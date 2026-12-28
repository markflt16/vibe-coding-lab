import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  // 【先当黑盒】build 时用 GitHub Pages 的子路径前缀；开发时仍用根路径
  base: command === "build" ? "/vibe-coding-lab/habits-react-site/" : "/",
  build: {
    outDir: "../habits-react-site",
    emptyOutDir: true,
  },
}));