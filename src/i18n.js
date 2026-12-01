import { reactive } from "vue"

// Langue du site : français par défaut, anglais via le bouton FR/EN.
// Utilisation dans les templates : $t('Bonjour', 'Hello') ou $t({ fr: '…', en: '…' })
const saved = (() => { try { return localStorage.getItem("lang") } catch (e) { return null } })()

export const i18n = reactive({ lang: saved === "en" ? "en" : "fr" })

const titles = {
    fr: "Wilfried N'Soukpoe · Développeur Full Stack et fondateur de Yasori",
    en: "Wilfried N'Soukpoe · Full Stack Developer and founder of Yasori",
}

function apply() {
    document.documentElement.lang = i18n.lang
    document.title = titles[i18n.lang]
}

export function toggleLang() {
    i18n.lang = i18n.lang === "fr" ? "en" : "fr"
    try { localStorage.setItem("lang", i18n.lang) } catch (e) {}
    apply()
}

export function t(fr, en) {
    if (fr && typeof fr === "object") return fr[i18n.lang] ?? fr.fr
    return i18n.lang === "en" && en !== undefined ? en : fr
}

export default {
    install(app) {
        apply()
        app.config.globalProperties.$t = t
        app.config.globalProperties.$i18n = i18n
        app.config.globalProperties.$toggleLang = toggleLang
    },
}
