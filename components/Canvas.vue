<template>
    <div ref="threeCanvas" class="w-full h-full"></div>

    <div class="absolute top-2 left-2 text-black p-2 text-sm z-10">
        <p>Camera Position:</p>
        <p>
            x: {{ cameraPos.x.toFixed(2) }}, y: {{ cameraPos.y.toFixed(2) }}, z:
            {{ cameraPos.z.toFixed(2) }}
        </p>
        <p>spotLightPos Position:</p>
        <p>
            x: {{ spotLightPos.x.toFixed(2) }}, y: {{ spotLightPos.y.toFixed(2) }}, z:
            {{ spotLightPos.z.toFixed(2) }}
        </p>
    </div>
</template>

<script setup>
    import { onMounted, ref } from 'vue'
    import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
    import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'

    const threeCanvas = ref(null)
    const cameraPos = reactive({ x: 0, y: 0, z: 0 })
    const spotLightPos = reactive({ x: 0, y: 0, z: 0 })

    // Ambil Three dari nuxtApp
    const { $three } = useNuxtApp()

    onMounted(() => {
        const scene = new $three.Scene()
        scene.background = new $three.Color(0xf0f0f0)

        const camera = new $three.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        )
        const renderer = new $three.WebGLRenderer()
        renderer.setSize(window.innerWidth, window.innerHeight)
        threeCanvas.value.appendChild(renderer.domElement)

        const width = threeCanvas.value.clientWidth
        const height = threeCanvas.value.clientHeight
        renderer.setSize(width, height)
        camera.aspect = width / height
        camera.updateProjectionMatrix()
        camera.position.set(20, 20, 30)
        camera.lookAt(0, 1, 0)

        // Tambahkan AmbientLight untuk cahaya menyebar
        const ambientLight = new $three.AmbientLight(0xffffff, 0.5)
        scene.add(ambientLight)

        // Tambahkan SpotLight untuk fokus objek
        const spotLight = new $three.SpotLight(0xff0000, 400)
        spotLight.position.set(10, 15, 30)
        spotLight.castShadow = true
        scene.add(spotLight)

        // Membuat helper untuk visualisasi posisi spotLight
        const lightHelper = new $three.SpotLightHelper(spotLight)
        scene.add(lightHelper)

        // OrbitControls
        const controls = new OrbitControls(camera, renderer.domElement)
        controls.enableDamping = true

        const loadedModel = ref(null)
        const loader = new GLTFLoader()
        loader.load(
            '/model/mac.glb',
            (gltf) => {
                const model = gltf.scene

                // Atur bayangan pada model
                model.traverse((child) => {
                    if (child.isMesh) {
                        child.castShadow = true
                        child.receiveShadow = true
                    }
                })

                scene.add(model)
                loadedModel.value = model
            },
            undefined,
            (error) => {
                console.error('Error loading model', error)
            }
        )

        const animate = function () {
            requestAnimationFrame(animate)

            if (loadedModel.value) {
                loadedModel.value.rotation.y += 0.01 // Putar ke kanan
            }

            // Update posisi kamera ke reactive state
            cameraPos.x = camera.position.x
            cameraPos.y = camera.position.y
            cameraPos.z = camera.position.z

            spotLightPos.x = spotLight.position.x
            spotLightPos.y = spotLight.position.y
            spotLightPos.z = spotLight.position.z

            renderer.render(scene, camera)
        }

        animate()

        window.addEventListener('resize', () => {
            const width = threeCanvas.value.clientWidth
            const height = threeCanvas.value.clientHeight
            renderer.setSize(width, height)
            camera.aspect = width / height
            camera.updateProjectionMatrix()
        })

        // Keyboard Control
        const step = 0.2
        window.addEventListener('keydown', (event) => {
            switch (event.key) {
                case 'ArrowUp':
                    spotLight.position.z -= step
                    break
                case 'ArrowDown':
                    spotLight.position.z += step
                    break
                case 'ArrowLeft':
                    spotLight.position.x -= step
                    break
                case 'ArrowRight':
                    spotLight.position.x += step
                    break
                case 'w':
                    spotLight.position.y += step
                    break
                case 's':
                    spotLight.position.y -= step
                    break
            }
        })
    })
</script>
