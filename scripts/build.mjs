// Bundles the editor page (src/, CodeMirror 6) into static/editor.js.
// Run: npm run build (add --watch with npm run dev while editing).
import esbuild from "esbuild";
import { editorStatic } from "./editorStaticPlugin.mjs";

const watch = process.argv.includes("--watch");
const ctx = await esbuild.context({
  entryPoints: ["src/main.ts"],
  bundle: true,
  format: "iife",
  target: "es2020",
  minify: !watch,
  sourcemap: watch ? "inline" : false,
  legalComments: "eof",
  outfile: "static/editor.js",
  logLevel: "info",
  // hdldiagram blocks are drawn in the page by the HDLDiagram plugin's own core (the hdldiagram
  // package, from GitHub); the Edit button opens the HDLDiagram editor page, bundled in as text.
  plugins: [editorStatic],
});
if (watch) await ctx.watch();
else {
  await ctx.rebuild();
  await ctx.dispose();
}
