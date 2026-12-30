import { build } from "esbuild";
import { copyFile, mkdir, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(root, "../static/maze");

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

for (const [entry, output] of [
  ["src/main.js", "game.js"],
  ["src/embedded.js", "embedded.js"],
]) {
  await build({
    entryPoints: [resolve(root, entry)],
    bundle: true,
    format: "esm",
    target: ["es2022"],
    outfile: resolve(outDir, output),
    sourcemap: true,
    minify: true,
    legalComments: "none",
    external: ["module"],
    logLevel: "info",
  });
}

await copyFile(
  resolve(root, "node_modules/@mujoco/mujoco/mujoco.wasm"),
  resolve(outDir, "mujoco.wasm"),
);

const licenseDir = resolve(outDir, "licenses");
await mkdir(licenseDir, { recursive: true });
for (const file of ["APACHE-2.0.txt", "THREE-MIT.txt", "THIRD_PARTY_NOTICES.md"]) {
  await copyFile(resolve(root, file), resolve(licenseDir, file));
}

console.log("Built /static/maze/game.js, embedded.js + mujoco.wasm (+ licenses)");
