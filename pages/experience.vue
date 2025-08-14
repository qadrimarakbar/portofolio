<script setup>
    const { getText } = useText()

    const cards = computed(() => getText('experience', 'cards'))
</script>

<template>
    <div class="flex items-center justify-center xl:absolute xl:inset-0">
        <div class="mx-auto w-full max-w-6xl px-4 py-24">
            <!-- Title Section -->
            <div class="mb-4 text-center md:mb-12">
                <h1
                    class="text-black-app text-2xl font-semibold sm:text-3xl md:text-4xl lg:text-[3rem]"
                >
                    {{ getText('experience', 'title') }}
                </h1>
                <p class="pt-4 text-base text-gray-700 sm:text-lg"></p>
            </div>

            <div class="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
                <div
                    v-for="(card, index) in cards"
                    :key="index"
                    class="group rounded-4xl border-1 border-gray-200 bg-white p-6 transition-all duration-700 hover:scale-105 hover:shadow-lg"
                >
                    <div class="mb-4 flex items-center">
                        <div class="mr-4 flex items-center justify-center">
                            <font-awesome-icon :icon="card.icon" class="text-xl text-gray-500" />
                        </div>
                        <div>
                            <h3
                                class="bg-gradient bg-clip-text text-xl font-semibold text-transparent"
                            >
                                {{ card.title }}
                            </h3>
                        </div>
                    </div>
                    <p class="mb-4 text-gray-600">{{ card.description }}</p>
                </div>
            </div>
        </div>
    </div>
</template>
