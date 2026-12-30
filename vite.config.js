import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
export default defineConfig({
  server: {
    host: "localhost",
    port: '3000',
  },
  plugins: [react(), tailwindcss()],
});		
