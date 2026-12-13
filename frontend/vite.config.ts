import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

// https://vite.dev/config/
// Plugins: Framework -> Compiler -> CSS/Styling
export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [devtools(), tanstackStart(), nitro(), viteReact(), tailwindcss()],
  optimizeDeps: {
    include: ["rehype-callouts"],
  },
});
