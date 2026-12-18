import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import wgslVitePlugin from "@vgpu/wgsl/loader-vite";

export default defineConfig(({ command }) => ({
  // Dev (npm run dev) par base "/" rahega, build (deploy) par repo ka path
  base: command === "build" ? "/Demo-React-Bits-Comp/" : "/",
  plugins: [react(), tailwindcss(), wgslVitePlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));