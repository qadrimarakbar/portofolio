// composables/useText.js

import { texts } from '@/locales/texts'
import { useState } from '#app' // dari nuxt bawaan, sama kayak ref

// global selectedLang
export const useSelectedLang = () => useState('selectedLang', () => 'en')

// function getText global
export const useText = () => {
    const selectedLang = useSelectedLang()

    const getText = (section, field) => {
        return texts[selectedLang.value]?.[section]?.[field] || ''
    }

    return { getText, selectedLang }
}
