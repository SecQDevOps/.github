// Print the version the next release of a branch would carry, without the leading v.
//
// Asked of release-please itself, the program that will cut that release, from the
// same config and manifest: it reads the commits since the last release and opens
// nothing. Anything computed beside it -- parsed from commit subjects here, say --
// could disagree with it about a footer or a config key, and a candidate named for
// one version that releases as another is worse than none.
//
// Environment: GITHUB_TOKEN, GITHUB_REPOSITORY (owner/name), BRANCH. release-please
// is found through NODE_PATH.

"use strict";

const { GitHub, Manifest, setLogger } = require("release-please");

// stdout carries the version and nothing else.
const quiet = () => {};
setLogger({
  error: console.error,
  warn: console.error,
  info: quiet,
  debug: quiet,
  trace: quiet,
});

async function main() {
  const [owner, repo] = (process.env.GITHUB_REPOSITORY || "").split("/");
  const branch = process.env.BRANCH;
  if (!owner || !repo || !branch) {
    throw new Error("GITHUB_REPOSITORY and BRANCH must be set");
  }
  const github = await GitHub.create({
    owner,
    repo,
    token: process.env.GITHUB_TOKEN,
    defaultBranch: branch,
  });
  const manifest = await Manifest.fromManifest(github, branch);
  const releases = await manifest.buildPullRequests();
  if (releases.length === 0) {
    throw new Error(
      `${branch} holds nothing to release: no feat, fix or breaking change since the last release`,
    );
  }
  if (releases.length > 1 || !releases[0].version) {
    throw new Error(
      `expected one release of ${owner}/${repo}, found ${releases.length}`,
    );
  }
  process.stdout.write(`${releases[0].version.toString()}\n`);
}

main().catch((error) => {
  console.error(`next-version: ${error.message}`);
  process.exit(1);
});
