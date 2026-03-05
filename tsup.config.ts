import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    "strings/index": "src/strings/index.ts",
    "arrays/index": "src/arrays/index.ts",
    "objects/index": "src/objects/index.ts",
    "dates/index": "src/dates/index.ts",
    "cli/index": "src/cli/index.ts",
  },
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  splitting: false,
  treeshake: true,
  shims: true,
});
