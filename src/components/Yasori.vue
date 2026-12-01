<template>
    <div id="yasori" class="section yasori-section">
        <div class="section__inner">
            <h1 class="section__title yasori__title">02.<span> Yasori</span></h1>
            <p class="section__lede">
                {{ $t(
                    "Mon studio indépendant. Des apps pour les gens, des logiciels pour les équipes, avec la même exigence pour tout ce qu'il publie : calme, fini, durable, à vous.",
                    "My independent studio. Apps for people, software for teams, with one standard for everything it ships: calm, finished, kept, yours."
                ) }}
            </p>

            <!-- studio -->
            <a class="studio product" href="https://yasori.llc" target="_blank" rel="noopener">
                <img src="/logos/yasori.svg" alt="Yasori" width="110" height="110" />
                <div>
                    <p class="studio__eyebrow secondary-font">{{ $t("Fondateur · depuis 2025", "Founder · since 2025") }}</p>
                    <h2 class="studio__name primary-font">Yasori LLC</h2>
                    <p class="secondary-font studio__text">
                        {{ $t(
                            "Je m'occupe de tout : produit, design, code, infrastructure et mise en marché. Chaque app part d'un même gabarit maison (Expo, Next.js et Supabase, avec comptes, abonnements, monitoring et builds TestFlight) pour passer vite de l'idée au produit fini.",
                            "I handle everything: product, design, code, infrastructure and go-to-market. Every app starts from the same in-house template (Expo, Next.js and Supabase, with accounts, subscriptions, monitoring and TestFlight builds) to go from idea to finished product fast."
                        ) }}
                    </p>
                    <span class="studio__link secondary-font">yasori.llc ↗</span>
                </div>
            </a>

            <!-- products -->
            <div class="products">
                <a v-for="p in products" :key="p.name" class="product card" :href="p.link" target="_blank" rel="noopener">
                    <img :src="'/logos/' + p.logo" :alt="p.name" width="72" height="72" class="card__logo" />
                    <h3 class="primary-font card__name">{{ p.name }}</h3>
                    <p class="card__tagline secondary-font">{{ $t(p.tagline) }}</p>
                    <p class="card__desc secondary-font">{{ $t(p.description) }}</p>
                    <p class="card__stack secondary-font">{{ p.stack.join(" · ") }}</p>
                    <span class="card__link secondary-font">{{ p.linkLabel }} ↗</span>
                    <img v-if="p.screen" :src="'/screens/' + p.screen" :alt="p.name" class="card__screen" loading="lazy" />
                </a>
            </div>
        </div>
    </div>
</template>
<script>
export default {
    data() {
        return {
            products: [
                {
                    name: "Mot",
                    logo: "mot.svg",
                    tagline: { fr: "Un mot par jour. C'est tout le produit.", en: "One word a day. That's the whole product." },
                    description: {
                        fr: "Un mot arrive à 8 h avec son sens et trois exemples, puis revient en répétition espacée jusqu'à ce que vous le reteniez. Lingala, japonais, français et plus. App iOS, Android et courriel.",
                        en: "A word arrives at 8:00 with its meaning and three examples, then comes back with spaced repetition until you keep it. Lingala, Japanese, French and more. iOS, Android and email.",
                    },
                    stack: ["Expo", "React Native", "Supabase", "Astro", "Claude API"],
                    link: "https://yasori.llc/products/mot",
                    linkLabel: "yasori.llc/products/mot",
                    screen: "mot.png",
                },
                {
                    name: "Noteworm",
                    logo: "noteworm.svg",
                    tagline: { fr: "Enregistrez le cours. Suivez le plan.", en: "Record the lecture. Study the plan." },
                    description: {
                        fr: "Transforme un cours enregistré en fiches, en quiz et en résumé de cinq minutes, puis prépare un plan d'étude de vingt minutes par jour jusqu'à l'examen.",
                        en: "Turns a recorded lecture into flashcards, a quiz and a five-minute recap, then lays out a twenty-minute study plan every day until the exam.",
                    },
                    stack: ["Expo", "React Native", "Next.js", "Supabase"],
                    link: "https://noteworm.app",
                    linkLabel: "noteworm.app",
                    screen: "noteworm.png",
                },
                {
                    name: "Wilsen",
                    logo: "wilsen.svg",
                    tagline: { fr: "Trouvez ce qui marche. Faites-le vôtre. Publiez partout.", en: "Find what's working. Make it yours. Publish everywhere." },
                    description: {
                        fr: "Le pipeline de contenu complet pour les créateurs : repère ce qui circule dans votre créneau, le refait avec la voix et l'image de votre marque, puis le publie sur vos réseaux selon votre calendrier.",
                        en: "The full content pipeline for creators: spots what's spreading in your niche, rebuilds it in your brand's voice and look, then publishes it to your channels on schedule.",
                    },
                    stack: ["Next.js", "Astro", "TypeScript", "Docker"],
                    link: "https://wilsen.ai",
                    linkLabel: "wilsen.ai",
                },
                {
                    name: "TheNode",
                    logo: "thenode.svg",
                    tagline: { fr: "L'actualité techno, résumée chaque jour.", en: "Tech news, summarized every day." },
                    description: {
                        fr: "Une plateforme qui agrège et synthétise l'actualité techno. Collecte, traitement et mise en forme de l'infolettre quotidienne entièrement automatisés.",
                        en: "A platform that aggregates and summarizes tech news. Collecting, processing and formatting the daily newsletter is fully automated.",
                    },
                    stack: ["TypeScript", "Astro", "LLM"],
                    link: "https://github.com/nsWilfried/thenode.tech",
                    linkLabel: "github.com/nsWilfried/thenode.tech",
                },
            ],
        }
    },
}
</script>
<style lang="scss">
@import "../assets/scss/variables";

.yasori-section {
    background: #fafafa;
}

.product {
    display: block;
    transition: transform .25s ease, box-shadow .25s ease;

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 24px 48px -28px rgba(44, 62, 80, .45);
    }
}

.studio {
    display: flex;
    gap: 36px;
    align-items: center;
    background: #2C3E50;
    color: white;
    padding: 36px 40px;
    border-top: 4px solid $primary-color;
    margin-bottom: 28px;

    > img {
        width: 110px;
        flex-shrink: 0;
        transform: rotate(-5deg);
    }

    &__eyebrow {
        font-size: 14px;
        color: $primary-color;
    }

    &__name {
        font-size: 32px;
        font-weight: 700;
        margin: 4px 0 10px;
    }

    &__text {
        color: rgba(255, 255, 255, .8);
        line-height: 1.7;
        max-width: 720px;
    }

    &__link {
        display: inline-block;
        margin-top: 16px;
        color: $primary-color;
    }
}

.products {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 28px;
}

.card {
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    background: white;
    border-top: 4px solid $primary-color;
    padding: 30px 30px 32px;
    box-shadow: 0 1px 2px rgba(0, 0, 0, .05);

    &__logo {
        width: 72px;
        margin-bottom: 18px;
        transform: rotate(-5deg);
        transition: transform .25s;
    }

    &:hover &__logo {
        transform: rotate(0) scale(1.06);
    }

    &__name {
        font-size: 28px;
        font-weight: 700;
        color: #2C3E50;
    }

    &__tagline {
        color: $primary-color;
        font-size: 15px;
        font-weight: 500;
        margin: 2px 0 14px;
    }

    &__desc {
        color: #5D6D7E;
        font-size: 16px;
        line-height: 1.7;
    }

    &__stack {
        font-size: 14px;
        color: #8a94a0;
        margin: 16px 0;
    }

    &__link {
        color: #2C3E50;
        font-size: 15px;
        font-weight: 500;
        text-decoration: underline;
        text-decoration-color: $primary-color;
        text-underline-offset: 4px;
        word-break: break-all;
    }

    &__screen {
        width: 58%;
        margin: 28px auto -140px;
        border-radius: 26px;
        border: 1px solid #e5e7eb;
        box-shadow: 0 24px 40px -20px rgba(44, 62, 80, .45);
        transition: transform .35s ease;
    }

    &:hover &__screen {
        transform: translateY(-10px);
    }
}

@media (max-width: 900px) {
    .products {
        grid-template-columns: 1fr;
    }

    .studio {
        flex-direction: column;
        align-items: flex-start;
        padding: 28px;
        gap: 20px;
    }
}
</style>
