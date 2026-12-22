const path = require("node:path");
const { spawnSync } = require("node:child_process");

const args = process.argv.slice(2);
if (args.some(arg => arg !== "--run-browser")) {
  console.error("Usage: npm run validate:setup [-- --run-browser]");
  process.exit(1);
}
const tsc = require.resolve("typescript/bin/tsc");
const playwright = path.join(path.dirname(require.resolve("@playwright/test/package.json")), "cli.js");
const checks = [
  ["TypeScript", [tsc, "--noEmit"]],
  ["Playwright discovery", [playwright, "test", "--list"]],
];
if (args.includes("--run-browser")) checks.push(["Browser tests", [playwright, "test"]]);
else console.log("Browser tests are skipped. Add --run-browser to execute them.");

for (const [name, command] of checks) {
  console.log("\nChecking " + name);
  const started = Date.now();
  const result = spawnSync(process.execPath, command, {
    stdio: "inherit", env: process.env, timeout: name === "Browser tests" ? 300000 : 120000
  });
  const duration = ((Date.now() - started) / 1000).toFixed(1) + "s";
  if (result.error || result.status !== 0) {
    console.error(name + " failed after " + duration + ". " + (result.error?.message || "Review the output above."));
    process.exit(result.status || 1);
  }
  console.log(name + " passed in " + duration);
}
console.log("\nRequested checks passed.");
