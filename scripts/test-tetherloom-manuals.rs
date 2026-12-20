use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;
use std::sync::atomic::{AtomicU64, Ordering};

const FILES: [&str; 5] = [
    "index.html",
    "docs.js",
    "docs.css",
    "openapi.json",
    "reference.js",
];
static SEQUENCE: AtomicU64 = AtomicU64::new(0);

struct Fixture(PathBuf);

impl Fixture {
    fn new() -> Self {
        let path = std::env::temp_dir().join(format!(
            "tetherloom-manual-{}-{}",
            std::process::id(),
            SEQUENCE.fetch_add(1, Ordering::Relaxed)
        ));
        fs::create_dir(&path).unwrap();
        Self(path)
    }

    fn bundle(&self, version: &str) -> PathBuf {
        let meta = self.0.join(format!("meta-{version}"));
        let docs = meta.join("documentation");
        fs::create_dir_all(&docs).unwrap();
        let hashes: Vec<_> = FILES
            .iter()
            .map(|name| {
                let file = docs.join(name);
                fs::write(&file, format!("{version} {name}")).unwrap();
                format!("\"{name}\":\"{}\"", digest(&file))
            })
            .collect();
        fs::write(
            docs.join("manifest.json"),
            format!(
                "{{\"version\":\"{version}\",\"schema_sha256\":\"{}\",\"files\":{{{}}}}}",
                digest(&docs.join("openapi.json")),
                hashes.join(",")
            ),
        )
        .unwrap();
        archive(&meta);
        meta
    }

    fn publish(&self, meta: &Path, version: &str) -> bool {
        Command::new("bash")
            .arg("scripts/publish-tetherloom-manuals.sh")
            .arg(meta)
            .arg(version)
            .arg(self.0.join("manuals/tetherloom"))
            .status()
            .unwrap()
            .success()
    }
}

impl Drop for Fixture {
    fn drop(&mut self) {
        fs::remove_dir_all(&self.0).unwrap();
    }
}

fn digest(path: &Path) -> String {
    let output = Command::new("sha256sum").arg(path).output().unwrap();
    assert!(output.status.success());
    String::from_utf8(output.stdout)
        .unwrap()
        .split_whitespace()
        .next()
        .unwrap()
        .to_owned()
}

fn archive(meta: &Path) {
    assert!(
        Command::new("tar")
            .args(["-cJf"])
            .arg(meta.join("documentation.tar.xz"))
            .args(["-C"])
            .arg(meta.join("documentation"))
            .arg(".")
            .status()
            .unwrap()
            .success()
    );
}

#[test]
fn publishing_preserves_previous_versions_and_exact_bytes() {
    let fixture = Fixture::new();
    let first = fixture.bundle("1.2.3");
    assert!(fixture.publish(&first, "1.2.3"));
    assert!(fixture.publish(&first, "1.2.3"));
    let second = fixture.bundle("1.2.4");
    assert!(fixture.publish(&second, "1.2.4"));
    let root = fixture.0.join("manuals/tetherloom");
    for (version, meta) in [("1.2.3", first), ("1.2.4", second)] {
        for name in FILES
            .into_iter()
            .chain(["manifest.json", "documentation.tar.xz"])
        {
            let input = if name.ends_with(".xz") {
                meta.join(name)
            } else {
                meta.join("documentation").join(name)
            };
            assert_eq!(
                fs::read(input).unwrap(),
                fs::read(root.join(format!("v{version}")).join(name)).unwrap()
            );
        }
        assert!(
            fs::read_to_string(root.join("index.html"))
                .unwrap()
                .contains(&format!("v{version}/index.html"))
        );
    }
}

#[test]
fn invalid_version_or_content_cannot_be_published() {
    let fixture = Fixture::new();
    let meta = fixture.bundle("1.2.3");
    assert!(!fixture.publish(&meta, "1.2.4"));
    fs::write(meta.join("documentation/docs.js"), "wrong").unwrap();
    assert!(!fixture.publish(&meta, "1.2.3"));
    assert!(!fixture.0.join("manuals/tetherloom/v1.2.3").exists());
}

#[test]
fn existing_version_cannot_be_replaced() {
    let fixture = Fixture::new();
    let meta = fixture.bundle("1.2.3");
    assert!(fixture.publish(&meta, "1.2.3"));
    let published = fixture.0.join("manuals/tetherloom/v1.2.3/docs.js");
    fs::write(&published, "previous bytes").unwrap();
    assert!(!fixture.publish(&meta, "1.2.3"));
    assert_eq!(fs::read_to_string(published).unwrap(), "previous bytes");
}

#[test]
fn missing_archive_cannot_be_published() {
    let fixture = Fixture::new();
    let meta = fixture.bundle("1.2.3");
    fs::remove_file(meta.join("documentation.tar.xz")).unwrap();
    assert!(!fixture.publish(&meta, "1.2.3"));
    assert!(!fixture.0.join("manuals/tetherloom/v1.2.3").exists());
}

#[test]
fn archive_with_different_member_bytes_cannot_be_published() {
    let fixture = Fixture::new();
    let meta = fixture.bundle("1.2.3");
    let file = meta.join("documentation/docs.js");
    let original = fs::read(&file).unwrap();
    fs::write(&file, "different archive bytes").unwrap();
    archive(&meta);
    fs::write(&file, original).unwrap();
    assert!(!fixture.publish(&meta, "1.2.3"));
    assert!(!fixture.0.join("manuals/tetherloom/v1.2.3").exists());
}

#[test]
fn archive_with_unexpected_member_cannot_be_published() {
    let fixture = Fixture::new();
    let meta = fixture.bundle("1.2.3");
    let file = meta.join("documentation/unexpected.txt");
    fs::write(&file, "extra archive member").unwrap();
    archive(&meta);
    fs::remove_file(&file).unwrap();
    assert!(!fixture.publish(&meta, "1.2.3"));
    assert!(!fixture.0.join("manuals/tetherloom/v1.2.3").exists());
}

#[test]
fn published_versions_remain_discoverable_when_the_site_is_rebuilt() {
    let fixture = Fixture::new();
    for version in ["1.2.3", "1.2.4"] {
        let meta = fixture.bundle(version);
        assert!(fixture.publish(&meta, version));
    }
    for dir in ["scripts", "docs", "manifests", ".agents"] {
        fs::create_dir(fixture.0.join(dir)).unwrap();
    }
    for file in [
        "scripts/build-docs.py",
        "scripts/plugin_catalog.py",
        "scripts/releases.env",
        "docs/_template.html",
    ] {
        fs::copy(file, fixture.0.join(file)).unwrap();
    }
    for dir in ["templates", "manifests/plugins", ".agents/plugins"] {
        assert!(
            Command::new("cp")
                .args(["-R", dir])
                .arg(fixture.0.join(dir))
                .status()
                .unwrap()
                .success()
        );
    }
    assert!(
        Command::new("python3")
            .arg("-B")
            .arg(fixture.0.join("scripts/build-docs.py"))
            .status()
            .unwrap()
            .success()
    );
    for file in ["docs/index.html", "sitemap.xml", "sitemap.txt"] {
        let generated = fs::read_to_string(fixture.0.join(file)).unwrap();
        assert!(
            generated.contains("/manuals/tetherloom/"),
            "{file} omitted the manuals index"
        );
        for version in ["1.2.3", "1.2.4"] {
            assert!(
                generated.contains(&format!("/manuals/tetherloom/v{version}/")),
                "{file} omitted {version}"
            );
        }
    }
}
