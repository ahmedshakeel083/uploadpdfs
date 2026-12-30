## Coding standards

- Always keep constants in a separate module.
- Put shared types in a dedicated `types/` module when they are used across files.
- Keep components focused; extract a component or helper when it improves readability or reuse.
- Prefer files under 100 lines. If a file grows beyond 100 lines, consider splitting it; exceeding this is allowed when splitting would make the code harder to understand.
- Validate all untrusted input on the server. Client-side checks are for user feedback only.
- Keep secrets and AWS credentials on the server.
- Follow the installed Next.js documentation in `node_modules/next/dist/docs/` for framework APIs.