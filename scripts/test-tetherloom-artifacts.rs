//! Exercise the publication workflow's actual download step with local fixtures.

use std::env;
use std::fs;
use std::path::PathBuf;
use std::process::Command;
use std::sync::OnceLock;
use std::sync::atomic::{AtomicUsize, Ordering};

// v0.2.0 introduced the distro-neutral source RPM and debug packages.
const RELEASE_TAG: &str = "v0.2.0";
const SOURCE_RPM: &str = "srpm/tetherloom-server-0.2.0-1.src.rpm";
const ARM64_DEB: &str = "deb-arm64/tetherloom-server_0.2.0_arm64.deb";

struct FixtureDirectory(PathBuf);

impl FixtureDirectory {
    fn new() -> Self {
        static NEXT: AtomicUsize = AtomicUsize::new(0);
        let path = env::temp_dir().join(format!(
            "tetherloom-artifacts-{}-{}",
            std::process::id(),
            NEXT.fetch_add(1, Ordering::Relaxed)
        ));
        fs::create_dir(&path).unwrap();
        Self(path)
    }
}

impl Drop for FixtureDirectory {
    fn drop(&mut self) {
        fs::remove_dir_all(&self.0).unwrap();
    }
}

fn release_files() -> Vec<String> {
    let mut files = vec![
        SOURCE_RPM.into(),
        "repo-meta-tetherloom/manifest.json".into(),
    ];
    for arch in ["amd64", "arm64"] {
        for package in ["tetherloom-server", "tetherloom-server-dbgsym"] {
            files.push(format!("deb-{arch}/{package}_0.2.0_{arch}.deb"));
        }
    }
    for fedora in [43, 44, 45] {
        for arch in ["x86_64", "aarch64"] {
            for package in ["tetherloom-server", "tetherloom-server-debuginfo"] {
                files.push(format!(
                    "rpm-fc{fedora}-{arch}/{package}-0.2.0-1.fc{fedora}.{arch}.rpm"
                ));
            }
        }
        files.push(format!(
            "rpm-fc{fedora}-x86_64/tetherloom-server-selinux-0.2.0-1.fc{fedora}.noarch.rpm"
        ));
    }
    files
}

fn download_step() -> &'static str {
    static STEP: OnceLock<String> = OnceLock::new();
    STEP.get_or_init(|| {
        let output = Command::new("yq")
            .args([
                "-er",
                ".jobs.publish.steps[] | select(.name == \"Download tetherloom artifacts\") | .run",
                ".github/workflows/publish.yml",
            ])
            .output()
            .unwrap();
        assert!(
            output.status.success(),
            "{}",
            String::from_utf8_lossy(&output.stderr)
        );
        let script = String::from_utf8(output.stdout).unwrap();
        let run_id = "${{ steps.tetherloom-runid.outputs.run_id }}";
        assert!(script.contains(run_id));
        script.replace(run_id, "12345")
    })
}

fn run_step(files: impl IntoIterator<Item = impl AsRef<str>>) -> (bool, String) {
    let root = FixtureDirectory::new();
    let fixtures = root.0.join("fixtures");
    fs::create_dir(&fixtures).unwrap();
    for file in files {
        let path = fixtures.join(file.as_ref());
        fs::create_dir_all(path.parent().unwrap()).unwrap();
        fs::write(path, b"fixture").unwrap();
    }

    let fake_bin = PathBuf::from(env::var_os("TETHERLOOM_TEST_BIN").unwrap());
    assert!(fake_bin.is_absolute() && fake_bin.join("gh").is_file());
    let path = env::var_os("PATH").unwrap();
    let path = env::join_paths(std::iter::once(fake_bin).chain(env::split_paths(&path))).unwrap();
    let output = Command::new("bash")
        .args(["-euo", "pipefail", "-c", download_step()])
        .current_dir(&root.0)
        .env_clear()
        .env("PATH", path)
        .env("EVENT_NAME", "workflow_dispatch")
        .env("RELEASE_TAG", RELEASE_TAG)
        .env("ARTIFACT_FIXTURES", fixtures)
        .output()
        .unwrap();
    let log = format!(
        "{}{}",
        String::from_utf8_lossy(&output.stdout),
        String::from_utf8_lossy(&output.stderr)
    );
    (output.status.success(), log)
}

#[test]
fn missing_artifacts_are_refused() {
    // A successful source run without downloadable artifacts cannot be published.
    let (success, log) = run_step(std::iter::empty::<&str>());
    assert!(
        !success && log.contains("failed to download artifacts"),
        "{log}"
    );
}

#[test]
fn source_packages_do_not_replace_binaries() {
    // The source file cannot satisfy an installable binary package slot.
    let (success, log) = run_step([SOURCE_RPM, "repo-meta-tetherloom/manifest.json"]);
    assert!(
        !success && log.contains("deb-amd64/tetherloom-server_0.2.0_amd64.deb"),
        "{log}"
    );
}

#[test]
fn binary_packages_do_not_replace_sources() {
    // A successful binary download cannot compensate for a missing source package.
    let (success, log) = run_step([ARM64_DEB]);
    assert!(!success && log.contains(SOURCE_RPM), "{log}");
}

#[test]
fn complete_release_is_admitted() {
    // All release files for the reported tag can advance to signing.
    let (success, log) = run_step(release_files());
    assert!(success, "{log}");
}

#[test]
fn each_missing_release_file_is_refused() {
    // The downloader succeeds even when any one required file is absent.
    let files = release_files();
    for missing in &files {
        let (success, log) = run_step(files.iter().filter(|file| *file != missing));
        assert!(
            !success && log.contains(missing),
            "Missing {missing}\n{log}"
        );
    }
}

#[test]
fn source_package_from_a_different_release_is_refused() {
    // Another release's source cannot satisfy this release's source slot.
    for wrong_source in [
        "srpm/tetherloom-server-0.1.2-1.fc44.src.rpm",
        "srpm/tetherloom-server-0.2.1-1.src.rpm",
    ] {
        let mut files = release_files();
        files[0] = wrong_source.into();
        let (success, log) = run_step(files);
        assert!(
            !success && log.contains(SOURCE_RPM),
            "{wrong_source}\n{log}"
        );
    }
}

#[test]
fn misplaced_source_rpm_does_not_replace_server_rpm() {
    // A source RPM in the binary artifact still cannot fill the server slot.
    let server = "rpm-fc44-x86_64/tetherloom-server-0.2.0-1.fc44.x86_64.rpm";
    let mut files = release_files();
    files.retain(|file| file != server);
    files.push("rpm-fc44-x86_64/tetherloom-server-0.2.0-1.src.rpm".into());
    let (success, log) = run_step(files);
    assert!(!success && log.contains(server), "{log}");
}
