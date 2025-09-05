// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@components": "/src/components",
        "@layouts": "/src/layouts",
        "@pages": "/src/pages",
        "@styles": "/src/styles",
        "@utils": "/src/utils",
        "@icons": "/src/icons",
        "@api": "/src/api",
        "@data": "/src/data",
      },
    },
    server: {
      allowedHosts: ["1091b5c7debd.ngrok-free.app"],
    },
    define: {
      'import.meta.env.PUBLIC_CMS_API_ENDPOINT': JSON.stringify(process.env.PUBLIC_CMS_API_ENDPOINT),
    }
  },
});
