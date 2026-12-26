const { existsSync } = require("node:fs");
const { spawnSync } = require("node:child_process");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const command = existsSync("package-lock.json") ? "ci" : "install";
const result = spawnSync(npm, [command], { stdio: "inherit", env: process.env, shell: process.platform === "win32" });
process.exit(result.status ?? 1);
