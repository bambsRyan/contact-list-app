// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  modules: [
    "@nuxt/content",
    "@nuxt/eslint",
    "@nuxt/fonts",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxt/test-utils",
    "@nuxt/scripts",
    "@pinia/nuxt",
    "@primevue/nuxt-module",
  ],
  fonts: {
    families: [
      {
        name: "Mulish",
        provider: "google",
      },
      {
        name: "Philosopher",
        provider: "google",
      },
    ],
  },
  css: ["../assets/styles/global.scss"],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "_variables.scss" as *;',
        },
      },
    },
  },
});
