<template>
    <div class="nav-wrap" :class="{ 'is-scrolled': scrolled }">
        <!-- navbar desktop -->
        <nav class="navbar">
            <div class="navbar__content">
                <div class="navbar__logo"><Logo /></div>

                <ul class="navbar__links">
                    <li v-for="(item, index) in navLinks" :key="index">
                        <a :href="item.link" class="secondary-font">
                            <span class="text-red-400">0{{ index + 1 }}</span>.{{ $t(item.name) }}
                        </a>
                    </li>
                </ul>

                <button class="lang-toggle" @click="$toggleLang()" :aria-label="$t('Switch to English', 'Passer en français')">
                    <span :class="{ on: $i18n.lang === 'fr' }">FR</span>/<span :class="{ on: $i18n.lang === 'en' }">EN</span>
                </button>

                <div class="navbar__resume">
                    <Button :blank="true" :text="$t('Mon CV', 'Résumé')" class="uppercase" :link="cv" />
                </div>
            </div>
        </nav>

        <!-- navbar mobile -->
        <nav class="navbar__mobile">
            <div class="navbar__logo"><Logo /></div>
            <button class="lang-toggle ml-auto mr-6" @click="$toggleLang()" :aria-label="$t('Switch to English', 'Passer en français')">
                <span :class="{ on: $i18n.lang === 'fr' }">FR</span>/<span :class="{ on: $i18n.lang === 'en' }">EN</span>
            </button>
            <button class="burger" :class="{ open }" @click="open = !open" aria-label="Menu" :aria-expanded="open">
                <span></span><span></span><span></span>
            </button>
        </nav>
        <transition name="fade">
            <div v-if="open" class="mobile-menu" @click="open = false">
                <a v-for="(link, index) in navLinks" :key="index" :href="link.link">
                    <span class="text-red-400">0{{ index + 1 }}.</span> {{ $t(link.name) }}
                </a>
                <Button :text="$t('Mon CV', 'Résumé')" :blank="true" class="uppercase" :link="cv" />
            </div>
        </transition>
    </div>
</template>
<script>
import Button from "./Button.vue"
import Logo from "./Logo.vue"

export default {
    components: { Button, Logo },
    data() {
        return {
            open: false,
            scrolled: false,
            cv: "/Wilfried_Nsoukpoe_CV.pdf",
            navLinks: [
                { name: { fr: "À propos", en: "About" }, link: "#about" },
                { name: { fr: "Yasori", en: "Yasori" }, link: "#yasori" },
                { name: { fr: "Expérience", en: "Experience" }, link: "#experience" },
                { name: { fr: "Projets", en: "Projects" }, link: "#projects" },
                { name: { fr: "Formation", en: "Education" }, link: "#education" },
                { name: { fr: "Contact", en: "Contact" }, link: "#contact" },
            ],
        }
    },
    mounted() {
        this.onScroll = () => { this.scrolled = window.scrollY > 10 }
        window.addEventListener("scroll", this.onScroll, { passive: true })
    },
    unmounted() {
        window.removeEventListener("scroll", this.onScroll)
    },
}
</script>
<style lang="scss">
@import "../assets/scss/variables";

.nav-wrap {
    position: sticky;
    top: 0;
    z-index: 50;
    width: 100%;
    background: rgba(255, 255, 255, .8);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid transparent;
    transition: border-color .2s, box-shadow .2s;

    &.is-scrolled {
        border-bottom-color: #eef0f2;
        box-shadow: 0 6px 24px -18px rgba(44, 62, 80, .4);
    }
}

.navbar {
    display: flex;
    justify-content: center;
    padding: 18px 0;

    &__content {
        width: min(1200px, 90%);
        display: flex;
        align-items: center;
        gap: 32px;
    }

    &__links {
        display: flex;
        gap: 32px;
        margin-left: auto;

        a {
            font-size: 15px;
            color: #2C3E50;
            transition: color .2s;

            &:hover {
                color: $primary-color;
            }
        }
    }

    &__resume .fill {
        font-size: 15px;
        padding: 9px 22px;
    }

    &__mobile {
        display: none;
    }
}

.lang-toggle {
    font-family: $secondary-font;
    font-size: 14px;
    color: #9ca3af;
    letter-spacing: .04em;
    cursor: pointer;

    span {
        padding: 0 3px;
        transition: color .2s;
    }

    .on {
        color: #2C3E50;
        font-weight: 700;
    }

    &:hover span:not(.on) {
        color: $primary-color;
    }
}

.burger {
    width: 32px;
    height: 24px;
    position: relative;
    cursor: pointer;

    span {
        position: absolute;
        left: 0;
        width: 100%;
        height: 2px;
        background: #2C3E50;
        transition: transform .25s, opacity .25s, top .25s;

        &:nth-child(1) { top: 2px; }
        &:nth-child(2) { top: 11px; }
        &:nth-child(3) { top: 20px; }
    }

    &.open span {
        &:nth-child(1) { top: 11px; transform: rotate(45deg); }
        &:nth-child(2) { opacity: 0; }
        &:nth-child(3) { top: 11px; transform: rotate(-45deg); }
    }
}

.mobile-menu {
    position: fixed;
    inset: 64px 0 0 0;
    background: #2C3E50;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 28px;
    z-index: 49;

    a {
        color: white;
        font-family: $secondary-font;
        font-size: 20px;
    }

    .fill {
        border-color: white;
    }
}

.fade-enter-active, .fade-leave-active { transition: opacity .2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 1080px) {
    .navbar {
        display: none;
    }

    .navbar__mobile {
        display: flex;
        align-items: center;
        width: 90%;
        margin: 0 auto;
        height: 64px;
    }
}
</style>
