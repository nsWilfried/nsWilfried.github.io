<template>
    <div id="projects" class="section">
        <div class="section__inner projects">
            <h1 class="section__title projects__title">04.<span> {{ $t('Mes projets', 'My projects') }}</span></h1>
            <p class="section__lede">
                {{ $t("Les projets sur lesquels j'ai travaillé avant Yasori. Le reste est sur", 'Projects I worked on before Yasori. The rest is on') }}
                <a href="https://github.com/nsWilfried" target="_blank" rel="noopener" class="text-red-400 underline">GitHub</a>.
            </p>

            <section class="projects__content">
                <div class="project" v-for="(project, index) in projects" :key="index">
                    <div class="project__card">
                        <div class="project__media">
                            <img class="project__image" :src="'/imgs/' + project.thumbnail" :alt="project.name" loading="lazy">
                        </div>
                        <div class="px-6 pt-5">
                            <div class="mb-2 flex justify-between items-center gap-3">
                                <div class="flex items-center primary-font font-bold text-lg">
                                    <font-awesome-icon icon="fa-solid fa-play" class="text-xs text-red-400 pr-2" />
                                    <span>{{ $t(project.name) }}</span>
                                </div>
                                <div class="flex gap-4 shrink-0">
                                    <a v-if="project.githubLink" :href="project.githubLink" target="_blank" rel="noopener" aria-label="GitHub">
                                        <font-awesome-icon icon="fa-brands fa-github" class="transition__icon" />
                                    </a>
                                    <a v-if="project.liveView" :href="project.liveView" target="_blank" rel="noopener" :aria-label="$t('Voir en ligne', 'Live demo')">
                                        <font-awesome-icon class="transition__icon" icon="fa-solid fa-arrow-up-right-from-square" />
                                    </a>
                                </div>
                            </div>
                            <p class="project__desc secondary-font">{{ $t(project.description) }}</p>
                        </div>
                        <p class="project__stack secondary-font">{{ project.technos.join(" · ") }}</p>
                    </div>
                </div>
            </section>
        </div>
    </div>
</template>
<script>
export default {
    data() {
        return {
            projects: [
                {
                    name: { fr: "Site e-commerce", en: "E-commerce website" },
                    description: { fr: "Application web e-commerce pour un fast food, branchée sur l'API WooCommerce.", en: "E-commerce web app for a fast food restaurant, built on the WooCommerce API." },
                    thumbnail: "woocommerce.jpg",
                    technos: ["Angular", "Angular Material", "Firebase", "WooCommerce API", "Node.js/Express"],
                    githubLink: "https://github.com/nsWilfried/Authority-Ecommerce",
                    liveView: "https://ns-food-ecommerce.netlify.app",
                },
                {
                    name: { fr: "Blog", en: "Blog" },
                    description: { fr: "Application web de blogging développée à partir d'un template Colorlib.", en: "Blogging web app built from a Colorlib template." },
                    thumbnail: "blog.png",
                    technos: ["Vue.js", "AdonisJS", "PostgreSQL", "Tailwind CSS"],
                    githubLink: "https://github.com/nsWilfried/Axole-Template",
                    liveView: "https://nsblog.netlify.app",
                },
                {
                    name: { fr: "Authentification JWT", en: "JWT Authentication" },
                    description: { fr: "Système d'authentification par jeton avec Angular et JSON Web Token.", en: "Token-based authentication system with Angular and JSON Web Token." },
                    thumbnail: "jwt-auth-app.png",
                    technos: ["Angular", "Angular Material", "Node.js/Express", "JWT", "MongoDB"],
                    githubLink: "https://github.com/nsWilfried/Angular-jwt-auth",
                    liveView: "https://ns-jwt-angular-auth.netlify.app",
                },
                {
                    name: { fr: "API + documentation", en: "API + documentation" },
                    description: { fr: "API de blogging en Node.js/AdonisJS, livrée avec une documentation claire faite avec Swagger.", en: "Blogging API in Node.js/AdonisJS, shipped with clear Swagger documentation." },
                    thumbnail: "ns-blog-api.png",
                    technos: ["AdonisJS", "Swagger", "PostgreSQL", "SQLite"],
                    githubLink: "https://github.com/nsWilfried/Axole-Template",
                },
                {
                    name: { fr: "Clone de Google Keep", en: "Google Keep clone" },
                    description: { fr: "Un clone de Google Keep pour prendre et organiser ses notes.", en: "A Google Keep clone to take and organize notes." },
                    thumbnail: "google_keep_clone.png",
                    technos: ["Vue.js", "Supabase", "Tailwind CSS"],
                    githubLink: "https://github.com/nsWilfried/Google-Keep-Clone",
                    liveView: "https://ns-google-keep.netlify.app",
                },
                {
                    name: { fr: "Mon ancien portfolio", en: "My previous portfolio" },
                    description: { fr: "La première version de ce portfolio, avec envoi de courriels via PocketBase.", en: "The first version of this portfolio, with email sending through PocketBase." },
                    thumbnail: "portfolio.png",
                    technos: ["Vue.js", "PocketBase", "Tailwind CSS"],
                    githubLink: "https://github.com/nsWilfried/nsWilfried.github.io",
                },
            ],
        }
    },
}
</script>
<style lang="scss">
@import "../assets/scss/variables";

.projects__content {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
}

.project {
    display: flex;

    &__card {
        width: 100%;
        display: flex;
        flex-direction: column;
        background: white;
        border-top: 4px solid $primary-color;
        box-shadow: 0 1px 3px rgba(0, 0, 0, .06);
        transition: transform .25s, box-shadow .25s;

        &:hover {
            transform: translateY(-4px);
            box-shadow: 0 20px 40px -24px rgba(44, 62, 80, .45);
        }
    }

    &__media {
        aspect-ratio: 16 / 9;
        overflow: hidden;
        background: #2C3E50;
    }

    &__image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: top;
        transition: transform .4s;
    }

    &__card:hover &__image {
        transform: scale(1.08);
    }

    &__desc {
        color: #5D6D7E;
        font-size: 15px;
        line-height: 1.65;
    }

    &__stack {
        margin-top: auto;
        padding: 16px 24px 20px;
        font-size: 13px;
        color: #8a94a0;
    }
}

.transition__icon {
    transition: all .3s;

    &:hover {
        @apply text-red-400;
        transform: translateY(-3px);
    }
}

@media (max-width: 1000px) {
    .projects__content {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 640px) {
    .projects__content {
        grid-template-columns: 1fr;
    }
}
</style>
