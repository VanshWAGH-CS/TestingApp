# TestPilot suite setup

1. Review the files before copying them into your test repository. Merge existing files manually.
2. Run npm install to create package-lock.json and commit the lockfile.
3. Run npx playwright install for the browsers you need.
4. Run npm run typecheck and npm run test:list.
5. Run npm test when the target application is available.
6. Run npm run validate:setup for TypeScript and Playwright discovery checks.
7. To execute browser tests, install the selected browsers and run npm run validate:setup -- --run-browser.
8. The regression workflow can be run from the repository's Actions page. Use a self-hosted runner when the GitHub-hosted runner cannot reach your target. Register a Linux, macOS, or Windows machine on the same network where local Playwright reaches the target. During setup, add the custom label testpilot-target (for example, append --labels testpilot-target to GitHub's generated config command). For an existing runner, add the label in Settings → Actions → Runners → select the runner → Labels. Keep the runner online and choose self-hosted when dispatching. Preflight checks the target from that machine before tests and reports the runner name, network errors or verification redirects. A self-hosted runner executes workflow code on its machine; use only a trusted repository and workflow.

The generated configuration limits test discovery to the reviewed specs in this bundle. Older repository specs remain on disk. The generated configuration uses BASE_URL to override the target URL. Check project-specific fixtures and environment values before running. The workflow expects the browser project names in playwright.config.ts to match the selected browser. Set the repository Actions variable TESTPILOT_BASE_URL to use an accessible staging URL. CI preflight checks literal locators on each initial page and uploads its report. Dynamic locators and later page states still require test execution. Failed test traces are included in the GitHub Actions report artifact. Runs use one worker and no automatic retries to reduce burst traffic against public demo targets. Self-hosted mode selects only runners with the testpilot-target label.
