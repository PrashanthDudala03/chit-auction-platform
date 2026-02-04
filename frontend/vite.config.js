import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: '0.0.0.0',
    proxy: {
      "/api/login": {
        target: "http://chit-auth:8000",
        changeOrigin: true,
        secure: false,
      },
      "/api/register": {
        target: "http://chit-auth:8000",
        changeOrigin: true,
        secure: false,
      },
      "/api/chits": {
        target: "http://chit-chit:8000",
        changeOrigin: true,
        secure: false,
      },
      "/api/auctions": {
        target: "http://chit-auction:8000",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
