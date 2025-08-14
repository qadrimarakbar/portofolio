<script setup>
    import { ref } from 'vue'
    import { useRoute } from 'vue-router'

    const { getText, selectedLang } = useText()
    const route = useRoute()
    const isMenuOpen = ref(false)
    const links = [
        { label: 'about', path: '/about' },
        { label: 'skill', path: '/skill' },
        { label: 'experience', path: '/experience' },
        { label: 'project', path: '/project' },
        { label: 'certificate', path: '/certificate' },
    ]

    function selectLang(lang) {
        selectedLang.value = lang
    }

    function toggleMenu() {
        isMenuOpen.value = !isMenuOpen.value
    }
</script>

<template>
    <header class="fixed top-0 left-0 z-50 w-full bg-white">
        <div class="container mx-auto flex items-center justify-between px-4 py-3 md:py-5">
            <!-- Left Text -->
            <div
                class="text-3xl font-whisper font-semibold bg-gradient bg-clip-text text-transparent w-20"
            >
                <NuxtLink to="/">Qadri</NuxtLink>
            </div>

            <!-- Middle Menu (Desktop) -->
            <nav class="hidden space-x-6 md:flex">
                <template v-for="link in links" :key="link.path">
                    <NuxtLink
                        :to="link.path"
                        :class="[
                            'link-underline cursor-pointer',
                            route.path === link.path
                                ? 'bg-gradient bg-clip-text text-transparent'
                                : 'hover-bg-gradient hover:bg-clip-text hover:text-transparent',
                        ]"
                    >
                        {{ getText('navigation', link.label) }}
                    </NuxtLink>
                </template>
            </nav>

            <!-- Right Side -->
            <div class="flex items-center space-x-4">
                <div class="flex items-center">
                    <button
                        :class="[
                            'cursor-pointer rounded-l border-r-0 px-3 py-1 text-sm shadow-xl',
                            selectedLang === 'en'
                                ? 'bg-gradient text-white'
                                : 'bg-gray-100 text-gray-400 hover:bg-gray-100',
                        ]"
                        @click="selectLang('en')"
                    >
                        EN
                    </button>
                    <button
                        :class="[
                            'cursor-pointer rounded-r px-3 py-1 text-sm shadow-xl',
                            selectedLang === 'id'
                                ? 'bg-gradient text-white'
                                : 'bg-gray-100 text-gray-400 hover:bg-gray-100',
                        ]"
                        @click="selectLang('id')"
                    >
                        ID
                    </button>
                </div>

                <!-- Burger Menu (Mobile) -->
                <button class="md:hidden" @click="toggleMenu">
                    <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M4 6h16M4 12h16M4 18h16"
                        />
                    </svg>
                </button>
            </div>
        </div>

        <!-- Mobile Menu -->
        <div v-if="isMenuOpen" class="bg-white px-4 pb-4 shadow md:hidden">
            <nav class="flex flex-col space-y-3 text-center">
                <template v-for="link in links" :key="link.path">
                    <NuxtLink
                        :to="link.path"
                        :class="[
                            'cursor-pointer',
                            route.path === link.path
                                ? 'bg-gradient bg-clip-text text-transparent'
                                : '',
                        ]"
                        @click="toggleMenu"
                    >
                        {{ getText('navigation', link.label) }}
                    </NuxtLink>
                </template>
            </nav>
        </div>
    </header>
</template>
