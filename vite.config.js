import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // IMPORTANT for Amplify root hosting:
  base: "/",

  build: {
    // splits big bundles into smaller cached chunks
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom"],
        },
      },
    },

    // optional small optimizations
    cssCodeSplit: true,
    sourcemap: false,
  },
});


