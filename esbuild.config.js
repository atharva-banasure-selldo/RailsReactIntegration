require("esbuild").build({
  entryPoints: ["app/javascript/application.js"],
  bundle: true,
  outdir: "app/assets/builds",
  sourcemap: true,
  loader: { ".js": "jsx" },
  define: { "process.env.NODE_ENV": '"development"' }
}).catch(() => process.exit(1));
