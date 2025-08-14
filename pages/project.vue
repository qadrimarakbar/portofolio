<script setup>
    const { getText } = useText()
    const projects = computed(() => getText('projects', 'cards'))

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
    <div class="flex items-center justify-center">
        <div class="mx-auto w-full max-w-6xl px-4 py-24">
            <div class="mb-4 text-center md:mb-12">
                <h1
                    class="text-black-app text-2xl font-semibold sm:text-3xl md:text-4xl lg:text-[3rem]"
                >
                    {{ getText('projects', 'title') }}
                </h1>
                <p class="pt-4 pb-4 text-base text-gray-700 sm:text-lg">
                    {{ getText('projects', 'description') }}
                </p>
            </div>

            <!-- Projects Grid -->
            <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                <div
                    v-for="project in projects"
                    :key="project.title"
                    class="overflow-hidden rounded-lg bg-white shadow-lg transition-transform duration-300 hover:scale-105 cursor-pointer"
                    @click="openFullscreen(project.image)"
                >
                    <!-- Project Image -->
                    <div class="w-full">
                        <img
                            :src="project.image"
                            :alt="project.title"
                            class="w-full object-cover object-center"
                            style="height: 200px"
                        />
                    </div>

                    <!-- Project Content -->
                    <div class="p-6">
                        <h3 class="mb-2 text-xl font-semibold text-gray-800">
                            {{ project.title }}
                        </h3>
                        <p class="mb-4 text-gray-600 text-justify">{{ project.description }}</p>

                        <!-- Technologies -->
                        <div class="flex flex-wrap gap-2">
                            <span
                                v-for="tech in project.technologies"
                                :key="tech"
                                class="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700"
                            >
                                {{ tech }}
                            </span>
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
                        :src="selectedImage"
                        class="h-auto max-h-[90vh] w-full object-contain"
                        @click.stop
                    />
                </div>
            </div>
        </div>
    </div>
</template>
