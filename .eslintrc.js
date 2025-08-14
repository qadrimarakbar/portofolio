module.exports = {
    root: true,
    env: {
        browser: true,
        node: true,
    },
    extends: [
        'eslint:recommended',
        'plugin:vue/vue3-recommended',
        'plugin:nuxt/recommended',
        'plugin:prettier/recommended',
    ],
    plugins: ['vue', 'prettier'],
    rules: {
        'prettier/prettier': ['error'],
        'vue/multi-word-component-names': 'off', // disable untuk Nuxt pages default
    },
}
