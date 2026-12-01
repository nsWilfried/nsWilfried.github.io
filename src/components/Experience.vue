<template>
    <div id="experience" class="section">
        <div class="section__inner experience">
            <h1 class="section__title experience__title">03.<span> {{ $t('Expérience', 'Experience') }}</span></h1>

            <div class="divide-y divide-gray-100">
                <div v-for="(item, index) in experiences" :key="index" class="job">
                    <div class="job__meta">
                        <span class="job__role">{{ $t(item.job) }}</span>
                        <span class="job__date secondary-font">{{ $t(item.date) }}</span>
                        <span v-if="item.place" class="job__place secondary-font">{{ $t(item.place) }}</span>
                    </div>
                    <div class="job__body">
                        <span class="job__company">@{{ item.company }}</span>
                        <ul class="secondary-font">
                            <li v-for="(element, i) in item.achievements" :key="i">{{ $t(element) }}</li>
                        </ul>
                        <p v-if="item.stack" class="job__stack secondary-font">{{ item.stack.join(" · ") }}</p>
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
                    job: { fr: "Stagiaire en soutien informatique", en: "IT Support Intern" },
                    company: "Groupe Maskatel",
                    date: { fr: "Été 2026 · 3 mois", en: "Summer 2026 · 3 months" },
                    achievements: [
                        { fr: "Soutien informatique et dépannage des problèmes techniques rencontrés par les utilisateurs.", en: "Provided IT support and troubleshot users' technical issues." },
                        { fr: "Diagnostic des incidents, recherche de leurs causes et participation à leur résolution.", en: "Diagnosed incidents, found their root causes and helped resolve them." },
                        { fr: "Communication des constats et suivi des demandes de soutien.", en: "Reported findings and followed up on support requests." },
                    ],
                },
                {
                    job: { fr: "Développeur Full Stack", en: "Full Stack Developer" },
                    company: "Kwiko",
                    date: { fr: "2025 – début 2026", en: "2025 – early 2026" },
                    place: { fr: "Granby, QC · télétravail", en: "Granby, QC · remote" },
                    achievements: [
                        { fr: "Fonctionnalités full stack pour une application web de gestion de pharmacie qui réduit les tâches manuelles au quotidien.", en: "Built full stack features for a pharmacy management web app that cuts daily manual work." },
                        { fr: "Back-end en .NET (C#) et interface en React, de la conception à la mise en production.", en: ".NET (C#) back end and React front end, from design to production." },
                        { fr: "Conception d'API REST et interface optimisée pour gérer plusieurs pharmacies et succursales.", en: "Designed REST APIs and a UI optimized for managing multiple pharmacies and branches." },
                        { fr: "Soutien informatique en parallèle : diagnostic, résolution et suivi des demandes.", en: "Also handled IT support: diagnosis, resolution and follow-up on requests." },
                    ],
                    stack: ["C#", ".NET", "React", "REST"],
                },
                {
                    job: { fr: "Développeur Full Stack", en: "Full Stack Developer" },
                    company: "Hubelia",
                    date: { fr: "Juin 2023 – mars 2025", en: "June 2023 – March 2025" },
                    place: { fr: "Montréal · télétravail", en: "Montréal · remote" },
                    achievements: [
                        { fr: "Applications web à fort achalandage avec Vue (Nuxt 3), React (Next.js) et Node.js.", en: "Built high-traffic web apps with Vue (Nuxt 3), React (Next.js) and Node.js." },
                        { fr: "Fiabilité renforcée par des tests automatisés (Playwright, Testing Library).", en: "Improved reliability with automated tests (Playwright, Testing Library)." },
                        { fr: "Pipelines CI/CD (GitHub Actions) et environnements Docker et Kubernetes.", en: "Set up CI/CD pipelines (GitHub Actions) and managed Docker and Kubernetes environments." },
                        { fr: "Maintien de systèmes de commerce électronique et intégration d'outils et services.", en: "Maintained e-commerce systems and integrated third-party tools and services." },
                    ],
                    stack: ["Nuxt 3", "Next.js", "Node.js", "Playwright", "Kubernetes"],
                },
                {
                    job: { fr: "Développeur Front-End pigiste", en: "Freelance Front-End Developer" },
                    company: "ESMC",
                    date: { fr: "2022", en: "2022" },
                    achievements: [
                        { fr: "Interfaces de back-office en Angular et Material UI, consommant une API Spring Boot.", en: "Built Angular and Material UI back-office interfaces on a Spring Boot API." },
                        { fr: "Système de gestion des utilisateurs et de leurs droits dans le tableau de bord.", en: "Built a user and permissions management system for the dashboard." },
                    ],
                },
                {
                    job: { fr: "Développeur Full Stack pigiste", en: "Freelance Full Stack Developer" },
                    company: "Collège Père Augustin Planque",
                    date: { fr: "Octobre 2019 – août 2021", en: "October 2019 – August 2021" },
                    achievements: [
                        { fr: "Conception et refonte du site du collège (Vue, Sanity), optimisation SEO et maintenance.", en: "Designed and rebuilt the school website (Vue, Sanity), SEO and maintenance." },
                        { fr: "Mise en place de Moodle pour les cours en ligne, notamment pendant la crise de la COVID-19.", en: "Set up Moodle for online classes, especially during COVID-19." },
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
        font-size: 17px;
        color: #374151;
    }

    &__date {
        font-size: 15px;
        color: #6b7280;
    }

    &__place {
        font-size: 14px;
        color: #9ca3af;
    }

    &__company {
        display: inline-block;
        font-size: 26px;
        font-weight: 600;
        color: $primary-color;
        margin-bottom: 14px;
    }

    ul {
        color: #5D6D7E;
        line-height: 1.7;
        font-size: 16px;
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
        margin-top: 14px;
        font-size: 14px;
        color: #8a94a0;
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
