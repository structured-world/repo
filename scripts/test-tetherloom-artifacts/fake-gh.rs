//! Model `gh run view` and partial `gh run download` matches without network access.

use std::env;
use std::fs;
use std::io;
use std::path::Path;
use std::process::ExitCode;

fn main() -> io::Result<ExitCode> {
    let args: Vec<_> = env::args().skip(1).collect();
    match args.as_slice() {
        [command, action, ..] if command == "run" && action == "view" => {
            let tag = env::var("RELEASE_TAG").map_err(io::Error::other)?;
            println!(
                r#"{{"status":"completed","conclusion":"success","headBranch":{tag:?},"event":"release","workflowName":"Release"}}"#
            );
            Ok(ExitCode::SUCCESS)
        }
        [command, action, rest @ ..] if command == "run" && action == "download" => download(rest),
        _ => Err(io::Error::other("unexpected gh invocation")),
    }
}

fn download(args: &[String]) -> io::Result<ExitCode> {
    let destination = args
        .windows(2)
        .find(|pair| pair[0] == "-D")
        .map(|pair| Path::new(&pair[1]))
        .ok_or_else(|| io::Error::other("missing artifact destination"))?;
    let patterns: Vec<_> = args
        .windows(2)
        .filter(|pair| pair[0] == "--pattern")
        .map(|pair| pair[1].as_str())
        .collect();
    let fixtures = env::var_os("ARTIFACT_FIXTURES")
        .ok_or_else(|| io::Error::other("missing artifact fixtures"))?;
    let mut matched = false;
    for artifact in fs::read_dir(fixtures)? {
        let artifact = artifact?;
        let name = artifact.file_name();
        if patterns.iter().any(|pattern| {
            let name = name.to_string_lossy();
            match pattern.split_once('*') {
                Some((prefix, suffix)) => name.starts_with(prefix) && name.ends_with(suffix),
                None => name == *pattern,
            }
        }) {
            let output = destination.join(name);
            fs::create_dir_all(&output)?;
            for file in fs::read_dir(artifact.path())? {
                let file = file?;
                fs::copy(file.path(), output.join(file.file_name()))?;
            }
            matched = true;
        }
    }
    // GitHub CLI reports success when any requested pattern matches.
    Ok(if matched {
        ExitCode::SUCCESS
    } else {
        ExitCode::FAILURE
    })
}
