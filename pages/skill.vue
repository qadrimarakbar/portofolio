<script setup>
    const { getText } = useText()

    const skills = [
        {
            title: 'programmingLanguages',
            lists: ['PHP', 'JavaScript', 'TypeScript', 'Golang', 'Kotlin (Android)', 'Dart', 'Java', 'Python', 'C#'],
        },
        {
            title: 'frameworks',
            lists: [
                'Laravel',
                'CodeIgniter',
                'React.js',
                'Vue.js',
                'Next.js',
                'Nuxt.js',
                'Flutter',
                'React Native',
                'Node.js',
                'Express.js',
                'Gin Gonic',
                'Tailwind',
                'Bootstrap',
                'Jquery',
                'Django',
                'Spring Boot',
                '.NET',
            ],
        },
        {
            title: 'databases',
            lists: [
                'MySQL',
                'PostgreSQL',
                'Firebase',
                'MongoDB',
                'Redis',
                'SQLite',
                'SQL Server',
                'Oracle',
            ],
        },
    ]
</script>

<template>
    <div class="flex items-center justify-center xl:absolute xl:inset-0">
        <div class="mx-auto w-full max-w-6xl px-4 py-24">
            <div class="mb-4 text-center md:mb-12">
                <h1
                    class="text-black-app text-2xl font-semibold sm:text-3xl md:text-4xl lg:text-[3rem]"
                >
                    {{ getText('skills', 'title') }}
                </h1>
                <p class="pt-4 text-base text-gray-700 sm:text-lg">
                    {{ getText('skills', 'description') }}
                </p>
            </div>

            <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                <template v-for="skill in skills" :key="skill.title">
                    <div
                        class="text-black-app rounded-4xl p-6 shadow transition-all duration-300 ease-in-out hover:scale-[1.08] hover:rotate-3 hover:shadow-xl"
                    >
                        <h3
                            class="bg-gradient-2 mb-3 bg-clip-text font-semibold text-transparent md:text-2xl"
                        >
                            {{ getText('skills', skill.title) }}
                        </h3>

                        <div class="flex flex-wrap gap-2 pt-4">
                            <template v-for="item in skill.lists" :key="item">
                                <span
                                    class="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-800"
                                >
                                    {{ item }}
                                </span>
                            </template>
                        </div>
                    </div>
                </template>
            </div>
        </div>
    </div>
</template>
