<template>
    <div id="yasori" class="section yasori-section">
        <div class="section__inner">
            <h1 class="section__title yasori__title">02.<span> Yasori</span></h1>
            <p class="section__lede">
                Mon studio indépendant. Des apps pour les gens, des logiciels pour les équipes, avec la même exigence
                pour tout ce qu'il publie : calme, fini, durable, à vous.
            </p>

            <!-- studio -->
            <a class="studio product" href="https://yasori.llc" target="_blank" rel="noopener">
                <img src="/logos/yasori.svg" alt="Yasori" width="110" height="110" />
                <div>
                    <p class="studio__eyebrow secondary-font">Fondateur · 2025 – aujourd'hui</p>
                    <h2 class="studio__name primary-font">Yasori <span>LLC</span></h2>
                    <p class="secondary-font studio__text">
                        Je m'occupe de tout : produit, design, code, infrastructure et mise en marché. Chaque app
                        part d'un même gabarit maison (Expo + Next.js + Supabase, comptes, abonnements, monitoring,
                        builds TestFlight) pour passer vite de l'idée au produit fini.
                    </p>
                    <span class="studio__link secondary-font">yasori.llc ↗</span>
                </div>
            </a>

            <!-- products -->
            <div class="products">
                <a v-for="p in products" :key="p.name" class="product card" :href="p.link" target="_blank" rel="noopener">
                    <div class="card__head">
                        <img :src="'/logos/' + p.logo" :alt="p.name" width="72" height="72" class="card__logo" />
                        <span class="card__status secondary-font">{{ p.status }}</span>
                    </div>
                    <h3 class="primary-font card__name">{{ p.name }}</h3>
                    <p class="card__tagline secondary-font">{{ p.tagline }}</p>
                    <p class="card__desc secondary-font">{{ p.description }}</p>
                    <div class="card__tags">
                        <span v-for="t in p.stack" :key="t" class="secondary-font">#{{ t }}</span>
                    </div>
                    <span class="card__link secondary-font">{{ p.linkLabel }} ↗</span>
                    <img v-if="p.screen" :src="'/screens/' + p.screen" :alt="'Aperçu de ' + p.name" class="card__screen" loading="lazy" />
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
                    status: "En développement",
                    tagline: "Un mot par jour. C'est tout le produit.",
                    description: "Un mot arrive à 8 h avec son sens et trois exemples, puis revient en répétition espacée jusqu'à ce que vous le reteniez. Lingala, japonais, français et plus. App iOS, Android et courriel.",
                    stack: ["Expo", "ReactNative", "Supabase", "Astro", "ClaudeAPI"],
                    link: "https://yasori.llc/products/mot",
                    linkLabel: "yasori.llc/products/mot",
                    screen: "mot.png",
                },
                {
                    name: "Noteworm",
                    logo: "noteworm.svg",
                    status: "En développement",
                    tagline: "Enregistrez le cours. Suivez le plan.",
                    description: "Transforme un cours enregistré en fiches, en quiz et en résumé de cinq minutes, puis prépare un plan d'étude de vingt minutes par jour jusqu'à l'examen.",
                    stack: ["Expo", "ReactNative", "NextJs", "Supabase", "IA"],
                    link: "https://noteworm.app",
                    linkLabel: "noteworm.app",
                    screen: "noteworm.png",
                },
                {
                    name: "Wilsen",
                    logo: "wilsen.svg",
                    status: "Bêta privée à venir",
                    tagline: "Trouvez ce qui marche. Faites-le vôtre. Publiez partout.",
                    description: "Le pipeline de contenu complet pour les créateurs : repère ce qui circule dans votre créneau, le refait avec la voix et l'image de votre marque, puis le publie sur vos réseaux selon votre calendrier.",
                    stack: ["NextJs", "Astro", "TypeScript", "Docker", "IA"],
                    link: "https://wilsen.ai",
                    linkLabel: "wilsen.ai",
                },
                {
                    name: "TheNode",
                    logo: "thenode.svg",
                    status: "Open source",
                    tagline: "L'actualité techno, résumée par l'IA.",
                    description: "Une plateforme qui agrège et synthétise l'actualité techno avec l'IA. Collecte, traitement et mise en forme de l'infolettre quotidienne entièrement automatisés.",
                    stack: ["TypeScript", "Astro", "LLM", "Automatisation"],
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
    transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;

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
        font-size: 13px;
        color: $primary-color;
    }

    &__name {
        font-size: 32px;
        font-weight: 700;
        margin: 4px 0 10px;

        span {
            font-size: 12px;
            vertical-align: middle;
            border: 1px solid rgba(255, 255, 255, .35);
            padding: 2px 6px;
            margin-left: 6px;
        }
    }

    &__text {
        color: rgba(255, 255, 255, .78);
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

    &__head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 18px;
    }

    &__logo {
        width: 72px;
        transform: rotate(-5deg);
        transition: transform .25s;
    }

    &:hover &__logo {
        transform: rotate(0) scale(1.06);
    }

    &__status {
        font-size: 12px;
        color: #2C3E50;
        background: #f2f3f4;
        padding: 4px 10px;
        border-radius: 999px;
    }

    &__name {
        font-size: 26px;
        font-weight: 700;
        color: #2C3E50;
    }

    &__tagline {
        color: $primary-color;
        font-size: 14px;
        margin: 4px 0 14px;
    }

    &__desc {
        color: #5D6D7E;
        font-size: 15px;
        line-height: 1.7;
    }

    &__tags {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 18px 0;

        span {
            font-size: 12px;
            background: #eef0f2;
            color: #4b5563;
            padding: 3px 10px;
            border-radius: 999px;
        }
    }

    &__link {
        color: #2C3E50;
        font-size: 14px;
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
