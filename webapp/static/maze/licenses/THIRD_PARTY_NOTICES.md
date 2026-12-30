# Third-party notices

The browser bundle in `webapp/static/maze/` contains:

- **MuJoCo 4.2.0** browser bindings and WebAssembly binary, via the official
  [`@mujoco/mujoco`](https://www.npmjs.com/package/@mujoco/mujoco) package.
  MuJoCo is developed by Google DeepMind and licensed under the Apache License
  2.0. The license text is included in [`APACHE-2.0.txt`](APACHE-2.0.txt).
- **three.js 0.188.0**, licensed under the MIT License. The license text is
  included in [`THREE-MIT.txt`](THREE-MIT.txt).

Development-only packages (not shipped in `webapp/static/maze/`): `esbuild`
(MIT), `puppeteer-core` (Apache-2.0). Their license files remain in
`node_modules/`.
