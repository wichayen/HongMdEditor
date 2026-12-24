// esbuild plugin: "editor-static:x" imports the hdldiagram package's
// tools/HDLDiagram_editor/static/x as text (the HDLDiagram editor page, its src/editorPage.ts).
import { readFile } from "node:fs/promises";
import path from "node:path";

const STATIC = path.resolve("node_modules/hdldiagram/tools/HDLDiagram_editor/static");

export const editorStatic = {
  name: "editor-static",
  setup(build) {
    build.onResolve({ filter: /^editor-static:/ }, (a) => ({
      path: path.resolve(STATIC, a.path.slice("editor-static:".length)),
      namespace: "editor-static",
    }));
    build.onLoad({ filter: /.*/, namespace: "editor-static" }, async (a) => ({
      contents: await readFile(a.path, "utf8"),
      loader: "text",
      watchFiles: [a.path],
    }));
  },
};
