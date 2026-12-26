# TestPilot suite setup

1. Review the files before copying them into your test repository. Merge existing files manually.
2. Run npm install to create package-lock.json and commit the lockfile.
3. Run npx playwright install for the browsers you need.
4. Run npm run typecheck and npm run test:list.
5. Run npm test when the target application is available.
6. Run npm run validate:setup for TypeScript and Playwright discovery checks.
7. To execute browser tests, install the selected browsers and run npm run validate:setup -- --run-browser.
8. The regression workflow can be run from the repository's Actions page.

The generated configuration limits test discovery to the reviewed specs in this bundle. Older repository specs remain on disk. The generated configuration uses BASE_URL to override the target URL. Check project-specific fixtures and environment values before running. The workflow expects the browser project names in playwright.config.ts to match the selected browser.
