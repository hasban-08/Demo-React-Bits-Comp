import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import wgslVitePlugin from "@vgpu/wgsl/loader-vite";

export default defineConfig({
  plugins: [react(), tailwindcss(), wgslVitePlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});