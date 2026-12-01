<template>
    <div id="experience" class="section">
        <div class="section__inner experience">
            <h1 class="section__title experience__title">03.<span> Expérience</span></h1>

            <div class="divide-y divide-gray-100">
                <div v-for="(item, index) in experiences" :key="index" class="job">
                    <div class="job__meta">
                        <span class="job__role">{{ item.job }}</span>
                        <span class="job__date secondary-font">{{ item.date }}</span>
                        <span v-if="item.place" class="job__place secondary-font">{{ item.place }}</span>
                    </div>
                    <div class="job__body">
                        <a v-if="item.link" :href="item.link" target="_blank" rel="noopener" class="job__company">@{{ item.company }}</a>
                        <span v-else class="job__company job__company--plain">@{{ item.company }}</span>
                        <ul class="secondary-font">
                            <li v-for="(element, i) in item.achievements" :key="i">{{ element }}</li>
                        </ul>
                        <div v-if="item.stack" class="job__stack">
                            <span v-for="t in item.stack" :key="t" class="secondary-font">#{{ t }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
export default {
    data() {
        return {
            experiences: [
                {
                    job: "Stagiaire en soutien informatique",
                    company: "Groupe Maskatel",
                    date: "Été 2026 · 3 mois",
                    link: "",
                    achievements: [
                        "Soutien informatique et dépannage des problèmes techniques rencontrés par les utilisateurs.",
                        "Diagnostic des incidents, recherche de leurs causes et participation à leur résolution.",
                        "Communication des constats et suivi des demandes de soutien.",
                    ],
                },
                {
                    job: "Développeur Full Stack",
                    company: "Kwiko",
                    date: "2025 – début 2026",
                    place: "Granby, QC · télétravail",
                    link: "",
                    achievements: [
                        "Fonctionnalités full stack pour une application web de gestion de pharmacie qui réduit les tâches manuelles au quotidien.",
                        "Back-end en .NET (C#) et interface en React, de la conception à la mise en production.",
                        "Conception d'API REST et interface optimisée pour gérer plusieurs pharmacies et succursales.",
                        "Soutien informatique en parallèle : diagnostic, résolution et suivi des demandes.",
                    ],
                    stack: ["CSharp", ".NET", "React", "REST"],
                },
                {
                    job: "Développeur Full Stack",
                    company: "Hubelia",
                    date: "Juin 2023 – mars 2025",
                    place: "Montréal · télétravail",
                    link: "",
                    achievements: [
                        "Applications web à fort achalandage avec Vue (Nuxt 3), React (Next.js) et Node.js.",
                        "Fiabilité renforcée par des tests automatisés (Playwright, Testing Library).",
                        "Pipelines CI/CD (GitHub Actions) et environnements Docker et Kubernetes.",
                        "Maintien de systèmes de commerce électronique et intégration d'outils et services.",
                    ],
                    stack: ["Nuxt3", "NextJs", "NodeJs", "Playwright", "Kubernetes"],
                },
                {
                    job: "Développeur Front-End freelance",
                    company: "ESMC",
                    date: "2022",
                    link: "https://esmcgie.com/",
                    achievements: [
                        "Interfaces de back-office en Angular et Material UI, consommant une API Spring Boot.",
                        "Système de gestion des utilisateurs et de leurs droits dans le tableau de bord.",
                    ],
                },
                {
                    job: "Développeur Full Stack freelance",
                    company: "Collège Père Augustin Planque",
                    date: "Octobre 2019 – août 2021",
                    link: "",
                    achievements: [
                        "Conception et refonte du site du collège (Vue, Sanity), optimisation SEO et maintenance.",
                        "Mise en place de Moodle pour les cours en ligne, notamment pendant la crise de la COVID-19.",
                    ],
                },
            ],
        }
    },
}
</script>
<style lang="scss">
@import "../assets/scss/variables";

.job {
    display: grid;
    grid-template-columns: 260px 1fr;
    gap: 32px;
    padding: 36px 0;

    &__meta {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    &__role {
        font-weight: 600;
        color: #374151;
    }

    &__date {
        font-size: 14px;
        color: #6b7280;
    }

    &__place {
        font-size: 13px;
        color: #9ca3af;
    }

    &__company {
        display: inline-block;
        font-size: 24px;
        font-weight: 500;
        color: $primary-color;
        text-decoration: underline;
        text-underline-offset: 5px;
        margin-bottom: 14px;

        &--plain {
            text-decoration: none;
        }
    }

    ul {
        color: #5D6D7E;
        line-height: 1.7;
        font-size: 15px;
        display: grid;
        gap: 6px;

        li {
            position: relative;
            padding-left: 22px;

            &::before {
                content: "▹";
                position: absolute;
                left: 0;
                color: $primary-color;
            }
        }
    }

    &__stack {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 16px;

        span {
            font-size: 12px;
            background: #eef0f2;
            color: #4b5563;
            padding: 3px 10px;
            border-radius: 999px;
        }
    }
}

@media (max-width: 800px) {
    .job {
        grid-template-columns: 1fr;
        gap: 12px;
        padding: 28px 0;
    }
}
</style>
