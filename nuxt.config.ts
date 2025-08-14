// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
    nitro: {
        preset: 'static',
    },
    compatibilityDate: '2024-11-01',
    devtools: { enabled: true },
    css: ['@/assets/css/main.css'],
    modules: ['@nuxt/eslint', '@nuxt/ui'],
    vite: {
        plugins: [tailwindcss()],
    },
})
