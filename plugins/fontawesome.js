import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
    faCode,
    faMobileScreenButton,
    faPenRuler,
    faServer,
} from '@fortawesome/free-solid-svg-icons'

export default defineNuxtPlugin((nuxtApp) => {
    library.add(faCode, faMobileScreenButton, faPenRuler, faServer)
    nuxtApp.vueApp.component('font-awesome-icon', FontAwesomeIcon)
})
