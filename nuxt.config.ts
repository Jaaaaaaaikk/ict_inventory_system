// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  runtimeConfig: {
    public: {
      NUXT_GOOGLE_CLIENT_ID: process.env.NUXT_GOOGLE_CLIENT_ID,
    },
  },
  app: {
    head: {
      title: "FHRC - ICT Inventory System",
      link: [
        {
          rel: "icon",
          type: "image/png",
          sizes: "512x512",
          href: "/images/logo/felcris-icon-white.png",
        },
      ],
    },
  },
});
