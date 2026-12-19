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
        assert!(
            Command::new("tar")
                .args(["-cJf"])
                .arg(meta.join("documentation.tar.xz"))
                .args(["-C"])
                .arg(&docs)
                .arg(".")
                .status()
                .unwrap()
                .success()
        );
        meta
    }

    fn publish(&self, meta: &Path, version: &str) -> bool {
        Command::new("bash")
            .arg("scripts/publish-tetherloom-manuals.sh")
            .arg(meta)
            .arg(version)
            .arg(self.0.join("manuals"))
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

#[test]
fn publishing_preserves_previous_versions_and_exact_bytes() {
    let fixture = Fixture::new();
    let first = fixture.bundle("1.2.3");
    assert!(fixture.publish(&first, "1.2.3"));
    assert!(fixture.publish(&first, "1.2.3"));
    let second = fixture.bundle("1.2.4");
    assert!(fixture.publish(&second, "1.2.4"));
    let root = fixture.0.join("manuals");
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
    assert!(!fixture.0.join("manuals/v1.2.3").exists());
}

#[test]
fn existing_version_cannot_be_replaced() {
    let fixture = Fixture::new();
    let meta = fixture.bundle("1.2.3");
    assert!(fixture.publish(&meta, "1.2.3"));
    let published = fixture.0.join("manuals/v1.2.3/docs.js");
    fs::write(&published, "previous bytes").unwrap();
    assert!(!fixture.publish(&meta, "1.2.3"));
    assert_eq!(fs::read_to_string(published).unwrap(), "previous bytes");
}
