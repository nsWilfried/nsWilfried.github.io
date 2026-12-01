<template>
    <div id="projects" class="section">
        <div class="section__inner projects">
            <h1 class="section__title projects__title">04.<span> Projets</span></h1>
            <p class="section__lede">
                Quelques projets personnels et open source, des newsletters propulsées par l'IA à mes premiers projets
                web. Le reste est sur <a href="https://github.com/nsWilfried" target="_blank" rel="noopener" class="text-red-400 underline">@github</a>.
            </p>

            <section class="projects__content">
                <div class="project" v-for="(project, index) in projects" :key="index">
                    <div class="project__card">
                        <div class="project__media">
                            <img v-if="project.thumbnail" class="project__image" :src="'/imgs/' + project.thumbnail" :alt="project.name" loading="lazy">
                            <div v-else class="project__placeholder secondary-font">
                                <span class="text-red-400">&gt;_</span> {{ project.placeholder }}
                            </div>
                        </div>
                        <div class="px-6 pt-5">
                            <div class="font-bold text-lg mb-2 flex justify-between items-center gap-3">
                                <div class="flex items-center">
                                    <font-awesome-icon icon="fa-solid fa-play" class="text-xs text-red-400 pr-2" />
                                    <span>{{ project.name }}</span>
                                </div>
                                <div class="flex gap-4 shrink-0">
                                    <a v-if="project.githubLink" :href="project.githubLink" target="_blank" rel="noopener" aria-label="GitHub">
                                        <font-awesome-icon icon="fa-brands fa-github" class="transition__icon" />
                                    </a>
                                    <a v-if="project.liveView" :href="project.liveView" target="_blank" rel="noopener" aria-label="Voir en ligne">
                                        <font-awesome-icon class="transition__icon" icon="fa-solid fa-arrow-up-right-from-square" />
                                    </a>
                                </div>
                            </div>
                            <p class="text-gray-600 text-sm leading-relaxed secondary-font">{{ project.description }}</p>
                        </div>
                        <div class="px-6 py-4 mt-auto">
                            <span v-for="(techno, i) in project.technos" :key="i"
                                class="secondary-font inline-block bg-gray-100 rounded-full px-3 py-1 my-1 text-xs text-gray-600 mr-2">
                                #{{ techno }}
                            </span>
                        </div>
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
                    name: "The Wall Street Reports",
                    description: "Une infolettre qui résume par l'IA l'actualité financière et économique mondiale.",
                    placeholder: "newsletter --finance",
                    technos: ["TypeScript", "LLM", "Automatisation"],
                    githubLink: "https://github.com/nsWilfried/thewallstreetreports",
                },
                {
                    name: "E-commerce Fast Food",
                    description: "Application web e-commerce pour un fast food, branchée sur l'API WooCommerce.",
                    thumbnail: "woocommerce.jpg",
                    technos: ["Angular", "Firebase", "WooCommerce", "Express"],
                    githubLink: "https://github.com/nsWilfried/Authority-Ecommerce",
                    liveView: "https://ns-food-ecommerce.netlify.app",
                },
                {
                    name: "Blog + API",
                    description: "Application de blogging en Vue avec son API AdonisJS documentée avec Swagger.",
                    thumbnail: "blog.png",
                    technos: ["VueJs", "AdonisJs", "PostgreSQL", "Swagger"],
                    githubLink: "https://github.com/nsWilfried/Axole-Template",
                    liveView: "https://nsblog.netlify.app",
                },
                {
                    name: "JWT Authentication",
                    description: "Système d'authentification par jeton avec Angular, Express et JSON Web Token.",
                    thumbnail: "jwt-auth-app.png",
                    technos: ["Angular", "Express", "JWT", "MongoDB"],
                    githubLink: "https://github.com/nsWilfried/Angular-jwt-auth",
                    liveView: "https://ns-jwt-angular-auth.netlify.app",
                },
                {
                    name: "Google Keep Clone",
                    description: "Un clone de Google Keep : notes, étiquettes et synchronisation en temps réel.",
                    thumbnail: "google_keep_clone.png",
                    technos: ["VueJs", "Supabase", "Tailwindcss"],
                    githubLink: "https://github.com/nsWilfried/Google-Keep-Clone",
                    liveView: "https://ns-google-keep.netlify.app",
                },
                {
                    name: "Mirai",
                    description: "Un bot Telegram de pronostics sportifs basé sur des modèles de deep learning.",
                    placeholder: "python mirai.py",
                    technos: ["Python", "DeepLearning", "Telegram"],
                    githubLink: "https://github.com/nsWilfried/Mirai",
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
        transition: transform .4s;
    }

    &__card:hover &__image {
        transform: scale(1.08);
    }

    &__placeholder {
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 15px;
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
