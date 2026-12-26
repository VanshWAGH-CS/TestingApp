const path = require("node:path");
const { spawnSync } = require("node:child_process");
const cli = path.join(path.dirname(require.resolve("@playwright/test/package.json")), "cli.js");
const browser = process.env.BROWSER || "chromium";
const args = [cli, "test", "--workers=1", "--retries=0", "--trace", "retain-on-failure"];
if (browser !== "all") args.push("--project=" + browser);
if (process.env.TEST_TAGS) args.push("--grep", process.env.TEST_TAGS);
const result = spawnSync(process.execPath, args, { stdio: "inherit", env: process.env });
process.exit(result.status ?? 1);
