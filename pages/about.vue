<script setup>
    const { getText } = useText()
</script>

<template>
    <div class="flex items-center justify-center xl:absolute xl:inset-0">
        <div class="mx-auto w-full max-w-6xl py-24">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                <div class="flex flex-col gap-8 order-2 md:order-1 px-4">
                    <div class="flex flex-col gap-6 text-left">
                        <h1
                            class="text-black-app text-2xl font-semibold sm:text-3xl md:text-4xl lg:text-[3rem]"
                        >
                            {{ getText('about', 'title') }}
                        </h1>
                        <p class="text-justify indent-12 text-base text-gray-700 sm:text-lg">
                            {{ getText('about', 'description1') }}
                        </p>
                        <p class="text-justify indent-12 text-base text-gray-700 sm:text-lg">
                            {{ getText('about', 'description2') }}
                        </p>
                    </div>
                </div>

                <div class="w-full h-[250px] md:h-[550px] relative order-1 md:order-2">
                    <MacBook />
                </div>
            </div>
        </div>
    </div>
</template>
