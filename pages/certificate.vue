<script setup>
    const { getText } = useText()

    // const cards = computed(() => getText('experience', 'cards'))

    // Sample certificate data with placeholder images
    const certificates = [
        {
            title: 'Algoritma dan Pemrograman',
            image: 'cert1.jpg',
            description: 'Evo Training',
        },
        {
            title: 'Android Database Training',
            image: 'cert2.jpg',
            description: 'WebHozz Training',
        },
        {
            title: 'Android Web App Training',
            image: 'cert3.jpg',
            description: 'WebHozz Training',
        },
        {
            title: 'Android Development Training',
            image: 'cert4.jpg',
            description: 'WebHozz Training',
        },
        {
            title: 'Latihan Dasar Kepemimpinan Siswa',
            image: 'cert5.jpg',
            description: 'SMA Diponegoro 1',
        },
    ]

    const selectedImage = ref(null)
    const showFullscreen = ref(false)

    const openFullscreen = (image) => {
        selectedImage.value = image
        showFullscreen.value = true
    }

    const closeFullscreen = () => {
        showFullscreen.value = false
        selectedImage.value = null
    }
</script>

<template>
    <div class="relative top-25">
        <!-- Title Section (di luar Flex/Grid utama) -->
        <div class="mb-8 text-center">
            <h1
                class="text-black-app text-2xl font-semibold sm:text-3xl md:text-4xl lg:text-[3rem]"
            >
                {{ getText('certificates', 'title') }}
            </h1>
        </div>

        <!-- Certificates Grid -->
        <div class="flex items-center justify-center">
            <div
                class="grid w-full max-w-7xl pb-20 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-12 px-4 md:px-12 lg:px-40"
            >
                <div
                    v-for="cert in certificates"
                    :key="cert.title"
                    class="cursor-pointer overflow-hidden rounded-lg bg-white shadow-lg transition-transform duration-300 hover:scale-105"
                    @click="openFullscreen(cert.image)"
                >
                    <div class="relative h-46">
                        <img
                            :src="'/images/' + cert.image"
                            :alt="cert.title"
                            class="h-full w-full object-cover"
                        />
                        <div
                            class="bg-opacity-0 hover:bg-opacity-20 absolute inset-0 transition-all duration-300"
                        ></div>
                    </div>
                    <div class="p-4">
                        <h3 class="mb-2 text-xl font-semibold text-gray-800">{{ cert.title }}</h3>
                        <p class="text-gray-600">{{ cert.description }}</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Fullscreen Modal -->
        <div
            v-if="showFullscreen"
            class="fixed inset-0 z-50 flex items-center justify-center"
            @click="closeFullscreen"
        >
            <!-- Background Overlay Only -->
            <div class="absolute inset-0 bg-black opacity-85"></div>

            <!-- Close Button -->
            <button
                @click="closeFullscreen"
                class="absolute top-4 right-4 text-4xl text-white hover:text-gray-300 z-50 cursor-pointer"
            >
                ×
            </button>

            <!-- Image Container -->
            <div class="relative mx-4 w-full max-w-4xl z-50">
                <img
                    :src="'/images/' + selectedImage"
                    class="h-auto max-h-[90vh] w-full object-contain"
                    @click.stop
                />
            </div>
        </div>
    </div>
</template>
