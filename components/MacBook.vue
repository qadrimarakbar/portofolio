<template>
    <div class="container">
        <canvas ref="laptopCanvas"></canvas>
    </div>
</template>

<script setup>
    import { ref, onMounted, onBeforeUnmount } from 'vue'
    import * as THREE from 'three'
    import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
    import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
    import { GUI } from 'lil-gui'
    import gsap from 'gsap'

    // Refs
    const laptopCanvas = ref(null)

    // State variables
    let mainTl, laptopAppearTl, laptopOpeningTl, screenOnTl, cameraOnTl, textureScrollTl, floatingTl
    let scene, camera, renderer, orbit
    let darkPlasticMaterial,
        cameraMaterial,
        baseMetalMaterial,
        logoMaterial,
        screenMaterial,
        keyboardMaterial
    let macGroup, lidGroup, bottomGroup, screenMesh, lightHolder, screenLight
    let screenImageTexture, screenCameraTexture
    let videoEl

    let openingControl, contentScrollControl
    const controlParams = {
        cameraOn: false,
        openingProgress: 0,
        contentScrollProgress: 0,
    }
    const screenSize = [29.4, 20]

    // Three.js initialization
    function initScene() {
        scene = new THREE.Scene()

        camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 10, 1000)
        camera.position.z = 65

        renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            canvas: laptopCanvas.value,
        })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        renderer.setSize(window.innerWidth, window.innerHeight)

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
        scene.add(ambientLight)

        lightHolder = new THREE.Group()
        scene.add(lightHolder)
        const light = new THREE.PointLight(0xfff5e1, 0.8)
        light.position.set(0, 5, 50)
        lightHolder.add(light)

        orbit = new OrbitControls(camera, renderer.domElement)
        orbit.minDistance = 45
        orbit.maxDistance = 120
        orbit.enablePan = false
        orbit.enableDamping = true

        macGroup = new THREE.Group()
        macGroup.position.z = -10
        scene.add(macGroup)
        lidGroup = new THREE.Group()
        macGroup.add(lidGroup)
        bottomGroup = new THREE.Group()
        macGroup.add(bottomGroup)
    }

    function updateSceneSize() {
        const container = laptopCanvas.value.parentElement
        const width = container.clientWidth
        const height = container.clientHeight
        
        camera.aspect = width / height
        camera.updateProjectionMatrix()
        renderer.setSize(width, height)
    }

    function createMaterials() {
        videoEl = document.createElement('video')

        const textLoader = new THREE.TextureLoader()
        screenImageTexture = textLoader.load(
            '/model/screen.jpg',
            (tex) => {
                tex.flipY = false
                tex.wrapS = THREE.RepeatWrapping
                tex.repeat.y = (tex.image.width / tex.image.height / screenSize[0]) * screenSize[1]
            }
        )

        screenCameraTexture = new THREE.VideoTexture(videoEl)
        screenCameraTexture.flipY = false
        screenMaterial = new THREE.MeshBasicMaterial({
            map: screenImageTexture,
            transparent: true,
            opacity: 0,
            side: THREE.BackSide,
        })

        const keyboardTexture = textLoader.load(
            '/model/keyboard.png'
        )
        keyboardMaterial = new THREE.MeshBasicMaterial({
            color: 0xfffffff,
            alphaMap: keyboardTexture,
            transparent: true,
        })

        darkPlasticMaterial = new THREE.MeshStandardMaterial({
            color: 0x000000,
            roughness: 0.9,
            metalness: 0.9,
        })
        cameraMaterial = new THREE.MeshBasicMaterial({
            color: 0x333333,
        })
        baseMetalMaterial = new THREE.MeshStandardMaterial({
            color: 0xcecfd3,
        })
        logoMaterial = new THREE.MeshBasicMaterial({
            color: 0xffffff,
        })
    }

    function render() {
        orbit.update()
        lightHolder.quaternion.copy(camera.quaternion)
        renderer.render(scene, camera)
        requestAnimationFrame(render)
    }

    // Model parsing and element creation
    function parseModel(glb) {
        ;[...glb.scene.children].forEach((child) => {
            if (child.name === '_top') {
                lidGroup.add(child)
                ;[...child.children].forEach((mesh) => {
                    if (mesh.name === 'lid') {
                        mesh.material = baseMetalMaterial
                    } else if (mesh.name === 'logo') {
                        mesh.material = logoMaterial
                    } else if (mesh.name === 'screen-frame') {
                        mesh.material = darkPlasticMaterial
                    } else if (mesh.name === 'camera') {
                        mesh.material = cameraMaterial
                    }
                })
            } else if (child.name === '_bottom') {
                bottomGroup.add(child)
                ;[...child.children].forEach((mesh) => {
                    if (mesh.name === 'base') {
                        mesh.material = baseMetalMaterial
                    } else if (mesh.name === 'legs') {
                        mesh.material = darkPlasticMaterial
                    } else if (mesh.name === 'keyboard') {
                        mesh.material = darkPlasticMaterial
                    } else if (mesh.name === 'inner') {
                        mesh.material = darkPlasticMaterial
                    }
                })
            }
        })
        
        // Scale down the entire model
        macGroup.scale.set(0.7, 0.7, 0.7)
    }

    function addScreen() {
        screenMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(screenSize[0], screenSize[1]),
            screenMaterial
        )
        screenMesh.position.set(0, 10.5, -0.11)
        screenMesh.rotation.set(Math.PI, 0, 0)
        lidGroup.add(screenMesh)

        screenLight = new THREE.RectAreaLight(0xffffff, 0, screenSize[0], screenSize[1])
        screenLight.position.set(0, 10.5, 0)
        screenLight.rotation.set(Math.PI, 0, 0)
        lidGroup.add(screenLight)

        const darkScreen = screenMesh.clone()
        darkScreen.position.set(0, 10.5, -0.111)
        darkScreen.rotation.set(Math.PI, Math.PI, 0)
        darkScreen.material = darkPlasticMaterial
        lidGroup.add(darkScreen)
    }

    function addKeyboard() {
        const keyboardKeys = new THREE.Mesh(new THREE.PlaneGeometry(27.7, 11.6), keyboardMaterial)
        keyboardKeys.rotation.set(-0.5 * Math.PI, 0, 0)
        keyboardKeys.position.set(0, 0.045, 7.21)
        bottomGroup.add(keyboardKeys)
    }

    // Animation timelines
    function createTimelines() {
        floatingTl = gsap
            .timeline({
                repeat: -1,
            })
            .to(
                [lidGroup.position, bottomGroup.position],
                {
                    duration: 1.5,
                    y: '+=1',
                    ease: 'power1.inOut',
                },
                0
            )
            .to([lidGroup.position, bottomGroup.position], {
                duration: 1.5,
                y: '-=1',
                ease: 'power1.inOut',
            })
            .timeScale(0)

        screenOnTl = gsap
            .timeline({
                paused: true,
            })
            .to(
                screenMaterial,
                {
                    duration: 0.1,
                    opacity: 0.96,
                },
                0
            )
            .to(
                screenLight,
                {
                    duration: 0.1,
                    intensity: 2.5,
                },
                0
            )

        laptopOpeningTl = gsap
            .timeline({
                paused: true,
                onUpdate: () => {
                    controlParams.openingProgress = laptopOpeningTl.progress()

                    if (openingControl) {
                        openingControl.updateDisplay()
                    }
                },
            })
            .from(
                lidGroup.position,
                {
                    duration: 0.75,
                    z: '+=.5',
                },
                0
            )
            .fromTo(
                lidGroup.rotation,
                {
                    duration: 1,
                    x: 0.5 * Math.PI,
                },
                {
                    x: -0.2 * Math.PI,
                },
                0
            )
            .to(
                screenOnTl,
                {
                    duration: 0.06,
                    progress: 1,
                },
                0.05
            )

        cameraOnTl = gsap
            .timeline({
                paused: true,
                reversed: true,
            })
            .to(
                cameraMaterial.color,
                {
                    duration: 0.01,
                    r: 0,
                    g: 255,
                    b: 0,
                },
                0
            )

        textureScrollTl = gsap
            .timeline({
                paused: true,
                onUpdate: () => {
                    controlParams.contentScrollProgress = textureScrollTl.progress()
                    if (contentScrollControl) {
                        contentScrollControl.updateDisplay()
                    }
                },
            })
            .to(screenImageTexture.offset, {
                duration: 2,
                y: 0.4,
                ease: 'power1.inOut',
            })

        laptopAppearTl = gsap
            .timeline({
                paused: true,
            })
            .fromTo(
                macGroup.rotation,
                {
                    x: 0.5 * Math.PI,
                    y: 0.2 * Math.PI,
                },
                {
                    duration: 2,
                    x: 0.05 * Math.PI,
                    y: -0.1 * Math.PI,
                },
                0
            )
            .fromTo(
                macGroup.position,
                {
                    y: -100,
                },
                {
                    duration: 0.05,
                    y: -3,
                },
                0
            )

        mainTl = gsap
            .timeline({
                defaults: {
                    ease: 'none',
                },
            })
            .to(
                laptopAppearTl,
                {
                    duration: 1.5,
                    progress: 1,
                },
                0
            )
            .to(
                laptopOpeningTl,
                {
                    duration: 1,
                    progress: 0.34,
                },
                0.5
            )
            .to(
                textureScrollTl,
                {
                    duration: 1.5,
                    progress: 1,
                },
                1.5
            )
            .to(textureScrollTl, {
                duration: 1,
                progress: 0,
            })
            .to(
                floatingTl,
                {
                    duration: 1,
                    timeScale: 1,
                },
                1
            )
    }

    // Webcam handling
    function connectToWebcam() {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            const constraints = { video: { width: 1280, height: 720, facingMode: 'user' } }
            navigator.mediaDevices
                .getUserMedia(constraints)
                .then((stream) => {
                    videoEl.srcObject = stream
                    videoEl.play()
                })
                .catch((err) => {
                    console.error('Unable to access the camera/webcam.', err)
                })
        } else {
            console.error('MediaDevices interface not available.')
        }
    }

    // Controls
    function createControls() {
        const gui = new GUI()
        gui.add(controlParams, 'cameraOn')
            .onChange((v) => {
                if (v) {
                    if (!videoEl.srcObject) {
                        connectToWebcam()
                    }
                    gsap.to(screenOnTl, {
                        duration: 0.2,
                        progress: 1,
                    })
                    cameraOnTl.play()
                    contentScrollControl.hide()
                } else {
                    cameraOnTl.reverse()
                    contentScrollControl.show()
                }
                screenMaterial.map = v ? screenCameraTexture : screenImageTexture
            })
            .name('camera on')

        openingControl = gui
            .add(controlParams, 'openingProgress', 0, 1)
            .onChange((v) => {
                laptopOpeningTl.progress(v)
            })
            .name('laptop opening animation')

        contentScrollControl = gui
            .add(controlParams, 'contentScrollProgress', 0, 1)
            .onChange((v) => {
                textureScrollTl.progress(v)
            })
            .name('scroll content')
    }

    // Lifecycle hooks
    onMounted(() => {
        initScene()
        createMaterials()

        const modelLoader = new GLTFLoader()
        modelLoader.load('/model/mac.glb', (glb) => {
            parseModel(glb)
            addScreen()
            addKeyboard()
            // createControls()
            createTimelines()
            mainTl.play(0)

            render()
            updateSceneSize()
            window.addEventListener('resize', updateSceneSize)
        })
    })

    onBeforeUnmount(() => {
        window.removeEventListener('resize', updateSceneSize)
        // Clean up Three.js resources
        if (renderer) {
            renderer.dispose()
        }
        if (scene) {
            scene.traverse((object) => {
                if (object.geometry) {
                    object.geometry.dispose()
                }
                if (object.material) {
                    if (Array.isArray(object.material)) {
                        object.material.forEach((material) => material.dispose())
                    } else {
                        object.material.dispose()
                    }
                }
            })
        }
    })
</script>

<style scoped>
    .container {
        position: relative;
        overflow: hidden;
        width: 100%;
        height: 100%;
    }

    canvas {
        display: block;
        width: 100%;
        height: 100%;
        cursor: grab;
    }

    :deep(.lil-gui) {
        --width: 450px;
        --name-width: 60%;
        max-width: 90%;
        --widget-height: 20px;
        font-size: 15px;
        --input-font-size: 15px;
        --padding: 10px;
        --spacing: 10px;
        --slider-knob-width: 5px;
        --background-color: rgba(5, 0, 15, 0.8);
        --widget-color: rgba(255, 255, 255, 0.3);
        --focus-color: rgba(255, 255, 255, 0.4);
        --hover-color: rgba(255, 255, 255, 0.5);
        --font-family: monospace;
    }
</style>
