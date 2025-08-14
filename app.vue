<template>
    <main class="font-poppins min-h-screen">
        <Header />
        <Transition name="fade-down" mode="out-in">
            <NuxtPage />
        </Transition>
    </main>
</template>

<style>
    /* Hide scrollbar for Chrome, Safari and Opera */
    ::-webkit-scrollbar {
        display: none;
    }

    /* Hide scrollbar for IE, Edge and Firefox */
    * {
        -ms-overflow-style: none; /* IE and Edge */
        scrollbar-width: none; /* Firefox */
    }
</style>
