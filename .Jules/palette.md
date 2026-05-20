## 2026-05-20 - [Bindings and Auth environment blockers]
**Learning:** In sandbox environments, `better-sqlite3` often fails to load binary bindings, and Firestore requires a valid project ID. This prevents the server from fully initializing, which can lead to blank screens in Playwright screenshots even if the frontend code is correct.
**Action:** Focus on build integrity and linting for verification when the runtime environment is unstable. Use `read_file` to verify JSX/Tailwind changes directly.
