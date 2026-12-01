<template>
    <swiper :effect="'cards'" :grabCursor="true" :modules="modules" class="mySwiper">
        <swiper-slide v-for="(card, i) in cards" :key="i">
            <div class="swiper__content">
                <div class="swiper__title flex w-full items-center">
                    <span class="text-red-400 secondary-font">0{{ i + 1 }}.</span>
                    <span class="pl-2 primary-font font-bold">{{ $t(card.title) }}</span>
                </div>

                <div v-for="group in card.groups" :key="group.name" class="secondary-font">
                    <span class="swiper__label">{{ $t(group.name) }}</span>
                    <div class="flex flex-wrap gap-3 pt-2">
                        <div v-for="item in group.items" :key="item.name" class="skill">
                            <img :src="icon(item.icon)" :alt="item.name" width="36" height="36" loading="lazy" />
                            <aside class="skill__tooltip">{{ item.name }}</aside>
                        </div>
                    </div>
                </div>
            </div>
        </swiper-slide>
    </swiper>
</template>
<script>
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/effect-cards";
import { EffectCards } from "swiper";

// Icônes : devicon (https://devicon.dev)
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";

export default {
    components: { Swiper, SwiperSlide },
    methods: {
        icon(path) {
            return path.startsWith("http") ? path : DEVICON + path;
        },
    },
    data() {
        return {
            modules: [EffectCards],
            cards: [
                {
                    title: { fr: "Front-End & Mobile", en: "Front-End & Mobile" },
                    groups: [
                        { name: { fr: "Langages", en: "Languages" }, items: [
                            { name: "TypeScript", icon: "typescript/typescript-original.svg" },
                            { name: "JavaScript", icon: "javascript/javascript-original.svg" },
                            { name: "HTML5", icon: "html5/html5-original.svg" },
                            { name: "CSS3", icon: "css3/css3-original.svg" },
                        ] },
                        { name: { fr: "Frameworks", en: "Frameworks" }, items: [
                            { name: "React / Next.js", icon: "react/react-original.svg" },
                            { name: "Vue / Nuxt", icon: "vuejs/vuejs-original.svg" },
                            { name: "Expo / React Native", icon: "https://cdn.simpleicons.org/expo/1f2937" },
                            { name: "Astro", icon: "astro/astro-original.svg" },
                            { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original.svg" },
                        ] },
                    ],
                },
                {
                    title: { fr: "Back-End & Données", en: "Back-End & Data" },
                    groups: [
                        { name: { fr: "Langages & frameworks", en: "Languages & frameworks" }, items: [
                            { name: "Node.js / Express", icon: "nodejs/nodejs-original.svg" },
                            { name: "C# / .NET", icon: "csharp/csharp-original.svg" },
                            { name: "AdonisJS", icon: "adonisjs/adonisjs-original.svg" },
                            { name: "Python", icon: "python/python-original.svg" },
                            { name: "Java", icon: "java/java-original.svg" },
                        ] },
                        { name: { fr: "Bases de données & API", en: "Databases & APIs" }, items: [
                            { name: "PostgreSQL", icon: "postgresql/postgresql-original.svg" },
                            { name: "MySQL", icon: "mysql/mysql-original.svg" },
                            { name: "Supabase", icon: "supabase/supabase-original.svg" },
                            { name: "Convex", icon: "https://cdn.simpleicons.org/convex" },
                        ] },
                    ],
                },
                {
                    title: { fr: "DevOps & IA", en: "DevOps & AI" },
                    groups: [
                        { name: { fr: "Outils & déploiement", en: "Tooling & deployment" }, items: [
                            { name: "Git", icon: "git/git-original.svg" },
                            { name: "Docker", icon: "docker/docker-original.svg" },
                            { name: "Kubernetes", icon: "kubernetes/kubernetes-original.svg" },
                            { name: "GitHub Actions", icon: "githubactions/githubactions-original.svg" },
                            { name: "Vercel", icon: "vercel/vercel-original.svg" },
                        ] },
                        { name: { fr: "IA & tests", en: "AI & testing" }, items: [
                            { name: "Claude Code", icon: "https://cdn.simpleicons.org/claude" },
                            { name: "Playwright", icon: "playwright/playwright-original.svg" },
                            { name: "Testing Library", icon: "https://cdn.simpleicons.org/testinglibrary" },
                        ] },
                    ],
                },
            ],
        };
    },
};
</script>

<style lang="scss">
@import "../assets/scss/variables";

.swiper {
    width: 360px;
    height: 400px;

    &__content {
        @apply shadow-sm border border-red-400 w-full p-7 h-full flex flex-col gap-6 justify-center;
    }

    &__title {
        font-size: 18px;
        padding-bottom: 4px;
    }

    &__label {
        font-size: 13px;
        opacity: .75;
    }

}

.skills {
    flex-direction: column;
}

@media (max-width: 1000px) {
    .swiper {
        width: 290px;
        height: 420px;
    }
}

.skill {
    position: relative;
    display: flex;
    justify-content: center;

    img {
        width: 36px;
        height: 36px;
        object-fit: contain;
        transition: transform .2s;
    }

    &:hover img {
        transform: translateY(-3px);
    }

    &:hover .skill__tooltip {
        opacity: 1;
    }
}

.skill__tooltip {
    opacity: 0;
    pointer-events: none;
    white-space: nowrap;
    background-color: $primary-bg;
    color: white;
    font-size: 12px;
    padding: 4px 8px;
    position: absolute;
    bottom: 46px;
    transition: opacity .2s ease-in;
    z-index: 30;

    &::before {
        content: "";
        position: absolute;
        bottom: -4px;
        left: calc(50% - 4px);
        width: 8px;
        height: 8px;
        background-color: $primary-bg;
        transform: rotate(45deg);
    }
}

.swiper-slide {
    color: $secondary-color;
    background-color: white;
}

.swiper-slide:nth-child(2n) {
    background-color: $primary-bg;
    color: white;
}

</style>
