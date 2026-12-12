# Contributing

Open a focused issue describing the user need and the client or CLI version. Use a feature branch and keep unrelated edits out of the PR. Run `npm ci --ignore-scripts`, `npm test`, and the installed tarball commands from the CI workflow. Keep module descriptions specific and write clear evidence and permission boundaries.

Do not add automatic dependency downloads, arbitrary remote skill installation, background services, credential collection, or destructive overwrites. Keep the optional MCP catalog read-only. Document compatibility claims and test cases for new install targets.
