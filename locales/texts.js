export const texts = {
    en: {
        navigation: {
            about: 'About',
            skill: 'Skill',
            experience: 'Experience',
            project: 'Project',
            certificate: 'Certificate',
        },
        about: {
            title: 'About Me',
            hi: "Hi I'm",
            description1: `​Hello, I'm Qadri! I'm a developer who enjoys exploring applications from the front-end to the back-end. My primary programming languages are PHP, JavaScript, Go (Golang), and Kotlin. I also have experience with other languages such as Java, Python, and C#. Managing databases? No problem—whether it's relational or non-relational, I'm ready to dive in.`,
            description2: `I'm also passionate about learning new things, especially with the rapid advancements in AI technology. I enjoy analyzing application requirements, collaborating with dynamic teams, and adapting to new challenges. I'm eager to contribute directly to building innovative products and help the team achieve its goals!`,
        },
        skills: {
            title: 'Skills',
            programmingLanguages: 'Programming Languages',
            frameworks: 'Frameworks',
            databases: 'Databases',
            description:
                'The following are the programming languages, frameworks, and databases that I have used. It is also possible that I may use other technologies.',
        },
        experience: {
            title: 'Experience',
            cards: [
                {
                    icon: 'code',
                    title: 'Web Development',
                    description:
                        'Building and developing website interfaces and functionalities using HTML, CSS, JavaScript, and modern frameworks such as Laravel, React, or Vue.',
                },
                {
                    icon: 'mobile-screen-button',
                    title: 'Mobile Development',
                    description:
                        'Creating Android applications using native technologies or cross-platform frameworks such as Kotlin, Jetpack Compose, and Flutter.',
                },
                {
                    icon: 'pen-ruler',
                    title: 'Slicing UI',
                    description:
                        'Translating designs from tools like Figma into functional and responsive user interfaces with clean and structured code.',
                },
                {
                    icon: 'server',
                    title: 'Bot & API Development',
                    description:
                        'Developing backend services, REST APIs, schedulers, and automation bots for applications, system integrations, or routine tasks using Node.js or Golang.',
                },
            ],
        },
        projects: {
            title: 'Projects',
            description: `Evenings and weekends are opportunities for me to learn and create. Outside of my primary job responsibilities, I use this time to work on application projects both web and mobile as part of my ongoing journey to grow and develop my skills in the field of technology.`,
            cards: [
                {
                    title: 'WiFi Billing Application',
                    description:
                        'An application to manage WiFi billing, including payment schedule settings and integration with WhatsApp Bot for automatic reminders.',
                    image: '/images/pr4.png',
                    technologies: ['Laravel', 'Vue.js', 'Bootstrap', 'MySQL', 'Node.js'],
                },
                {
                    title: 'Billing Scheduler',
                    description:
                        'An ongoing project to automate scheduled billing. Easy to use, timely, and hassle-free.',
                    image: '/images/pr1.png',
                    technologies: ['Kotlin', 'Firebase'],
                },
                {
                    title: 'Student Management Application',
                    description:
                        'An application for managing student data, including classes and automated student billing schedules.',
                    image: '/images/pr3.png',
                    technologies: ['Laravel', 'jQuery', 'Bootstrap', 'MySQL'],
                },
                {
                    title: 'School Website',
                    description:
                        'A school website to provide information about the school profile.',
                    image: '/images/pr2.png',
                    technologies: ['Laravel', 'Bootstrap', 'JavaScript'],
                },
                {
                    title: 'Portfolio Website',
                    description:
                        'A portfolio application to display personal information, with a simple and responsive design.',
                    image: '/images/pr5.png',
                    technologies: ['Nuxt.js', 'Tailwind'],
                },
            ],
        },
        certificates: {
            title: 'Certificates',
            description: `I have obtained several certificates in various fields, including web development, mobile development, and database management. I am committed to continuous learning and improving my skills.`,
        },
    },

    id: {
        navigation: {
            about: 'Tentang',
            skill: 'Keahlian',
            experience: 'Pengalaman',
            project: 'Proyek',
            certificate: 'Sertifikat',
        },
        about: {
            title: 'Tentang Saya',
            hi: 'Hai, saya',
            description1: `Hai, Saya Qadri! Saya developer yang suka ngulik aplikasi dari tampilan sampai dalemannya. Saya biasa ngoding pakai PHP, JavaScript, Go (Golang) dan Kotlin, pernah juga pakai bahasa lain seperti Java, Python dan c#. Ngurus database? Aman, mau yang relasional atau non-relasional, Gas aja.`,
            description2: `Saya juga suka belajar hal-hal baru, apalagi sekarang teknologi AI makin gila berkembangnya. Saya suka ngulik kebutuhan aplikasi, kerja bareng tim yang asik, dan bisa adaptasi sama hal-hal baru. Saya siap untuk terjun langsung bikin produk keren dan bantu tim untuk mencapai target!`,
        },
        skills: {
            title: 'Keahlian',
            programmingLanguages: 'Bahasa Pemrograman',
            frameworks: 'Framework',
            databases: 'Database',
            description:
                'Berikut adalah bahasa pemrograman, framework, dan database yang pernah saya gunakan. Tidak menutup kemungkinan saya menggunakan teknologi lainnya.',
        },
        experience: {
            title: 'Pengalaman',
            cards: [
                {
                    icon: 'code',
                    title: 'Web Development',
                    description:
                        'Membangun dan mengembangkan tampilan serta fungsi website menggunakan HTML, CSS, JavaScript, dan framework modern seperti Laravel, React atau Vue.',
                },
                {
                    icon: 'mobile-screen-button',
                    title: 'Mobile Development',
                    description:
                        'Membuat aplikasi Android dengan teknologi native atau cross-platform seperti Kotlin, Jetpack Compose, dan Flutter.',
                },
                {
                    icon: 'pen-ruler',
                    title: 'Slicing UI',
                    description:
                        'Mengubah desain dari tools seperti Figma menjadi antarmuka yang fungsional dan responsif dengan kode yang rapi dan sesuai desain.',
                },
                {
                    icon: 'server',
                    title: 'Bot & API Development',
                    description:
                        'Membuat layanan backend, REST API, scheduler, dan bot otomatis untuk kebutuhan aplikasi, integrasi sistem, atau tugas rutin menggunakan Node.js atau Golang.',
                },
            ],
        },
        projects: {
            title: 'Proyek',
            description: `Waktu malam dan akhir pekan bagi saya adalah kesempatan untuk belajar dan membangun. Di luar tanggung jawab pekerjaan utama, saya memanfaatkan waktu tersebut untuk mengerjakan proyek-proyek aplikasi, baik web maupun mobile, sebagai bagian dari perjalanan pengembangan diri saya di bidang teknologi.`,
            cards: [
                {
                    title: 'Aplikasi Tagihan Wifi',
                    description:
                        'Aplikasi untuk mengelola tagihan wifi, termasuk pengaturan jadwal pembayaran dan terintegrasi dengan WhatsApp Bot untuk reminder secara otomatis.',
                    image: '/images/pr4.png',
                    technologies: ['Laravel', 'Vue.js', 'Bootstrap', 'MySql', 'Node.js'],
                },
                {
                    title: 'Billing Sceduller',
                    description:
                        'Aplikasi yang sedang dikerjakan untuk mengatur penagihan otomatis secara terjadwal. Mudah digunakan, tepat waktu tanpa repot dan tanpa lupa.',
                    image: '/images/pr1.png',
                    technologies: ['Kotlin', 'Firebase'],
                },
                {
                    title: 'Aplikasi Manajemen Siswa',
                    description:
                        'Aplikasi untuk mengelola data siswa, termasuk kelas, dan jadwal tagihan siswa secara otomatis.',
                    image: '/images/pr3.png',
                    technologies: ['Laravel', 'Jquery', 'Bootstrap', 'MySql'],
                },
                {
                    title: 'Website Sekolah',
                    description: 'Website sekolah untuk memberikan informasi profil sekolah.',
                    image: '/images/pr2.png',
                    technologies: ['Laravel', 'Bootstrap', 'JavaScript'],
                },
                {
                    title: 'Portfolio Website',
                    description:
                        'Aplikasi portfolio untuk menampilkan semua informasi data diri, dengan tampilan sederhana dan responsive.',
                    image: '/images/pr5.png',
                    technologies: ['Nuxt.js', 'Tailwind'],
                },
            ],
        },
        certificates: {
            title: 'Sertifikat',
            description: `Saya telah mendapatkan beberapa sertifikat di berbagai bidang, termasuk pengembangan web, pengembangan seluler, dan manajemen database. Saya berkomitmen untuk terus belajar dan meningkatkan keterampilan saya.`,
        },
    },
}
