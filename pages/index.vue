<script setup>
    const { getText } = useText()
</script>

<template>
    <div class="absolute inset-0 flex items-center">
        <div class="mx-auto w-full max-w-6xl px-4">
            <div class="grid grid-cols-1 items-center gap-4 md:grid-cols-1 md:gap-6 lg:grid-cols-2">
                <!-- Kolom kiri (Foto) -->
                <div class="flex justify-center">
                    <img
                        src="~/assets/images/me.png"
                        alt="Profile Photo"
                        class="mt-8 h-64 w-64 rounded-full object-cover shadow-lg sm:h-90 sm:w-90 md:mt-0 md:h-[530px] md:w-[530px]"
                    />
                </div>

                <!-- Kolom kanan (Teks dan tombol) -->
                <div
                    class="mx-auto flex max-w-md flex-col items-center gap-2 text-center leading-tight"
                >
                    <p id="hi" class="mt-6 text-[1.4rem] font-medium opacity-60 md:text-[1.8rem]">
                        {{ getText('about', 'hi') }}
                    </p>
                    <h1 class="text-black-app text-[2rem] font-semibold md:text-[3rem]">
                        Qadri Mar Akbar
                    </h1>
                    <h3
                        class="bg-gradient bg-clip-text text-[1.5rem] text-transparent md:text-[2rem]"
                    >
                        Fullstack Developer
                    </h3>

                    <div class="flex gap-4">
                        <a
                            href="/Professional-Resume.pdf"
                            download
                            class="border-black-app text-black-app hover:bg-black-app mt-4 rounded-full border-2 px-6 py-2 transition hover:text-white"
                        >
                            Download CV
                        </a>
                        <a
                            href="https://www.linkedin.com/in/qadri-mar-akbar/"
                            target="_blank"
                            class="border-black-app text-black-app hover:bg-black-app mt-4 rounded-full border-2 px-6 py-2 transition hover:text-white"
                        >
                            LinkedIn
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
