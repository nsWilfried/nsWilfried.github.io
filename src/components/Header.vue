<template>
    <div class="w-full h-auto relative">
        <!-- particles js -->
        <Particles id="tsparticles" :particlesInit="particlesInit" url="/random.json" />

        <!-- navbar -->
        <Navbar />

        <div class="header w-full flex justify-center items-center">
            <section class="header__inner">
                <div class="grid items-center gap-12 lg:grid-cols-12">
                    <!-- personnal information -->
                    <div class="lg:col-span-7">
                        <p class="header__animation header__status secondary-font">
                            <span class="header__dot"></span> Ouvert aux nouvelles opportunités
                        </p>
                        <h1 class="header__animation text-2xl md:text-3xl text-red-400 uppercase pb-3 secondary-font">
                            Hi_ 👋, je suis
                        </h1>

                        <!-- name and position -->
                        <h1 class="header__title header__animation">Wilfried N'SOUKPOE</h1>
                        <h2 class="header__subtitle header__animation">
                            Développeur Full Stack<span class="text-red-400">.</span>
                            <br />
                            <span class="header__founder">Fondateur de <a href="https://yasori.llc" target="_blank" rel="noopener">Yasori</a></span><span style="color:#2C3E50">( )</span>
                        </h2>

                        <!-- description of myself -->
                        <p class="header__animation header__lede secondary-font">
                            Je conçois et je livre des applications web et mobiles, de la base de données jusqu'à
                            l'App Store. Avec mon studio <a href="https://yasori.llc" target="_blank" rel="noopener" class="text-red-400 underline">Yasori</a>,
                            je construis des apps grand public et des produits SaaS propulsés par l'IA.
                        </p>

                        <!-- buttons -->
                        <div class="header__animation flex flex-wrap gap-10 items-center">
                            <Button class="uppercase" :blank="false" text="Mes produits" link="#yasori" />
                            <a href="#contact" class="header__link secondary-font">Me contacter →</a>
                        </div>
                    </div>

                    <!-- code card -->
                    <div class="header__animation hidden lg:col-span-5 lg:flex justify-end items-center">
                        <div class="code-card shadow-xl">
                            <div class="code-card__bar">
                                <span class="bg-red-500"></span>
                                <span class="bg-yellow-300"></span>
                                <span class="bg-green-400"></span>
                                <em>aboutMe.ts</em>
                            </div>
                            <div class="code-card__body">
                                <p><em class="text-blue-400">const</em> <span class="text-green-400">aboutMe</span>
                                    <span class="text-pink-500">=</span> () <span class="text-pink-500">=&gt;</span> ({</p>
                                <p class="ml-6">position: <span class="text-white bg-red-400 px-1">'Full Stack Dev'</span>,</p>
                                <p class="ml-6">studio: <a href="https://yasori.llc" target="_blank" rel="noopener" class="text-yellow-300 hover:underline">'yasori.llc'</a>,</p>
                                <p class="ml-6">building: [<span class="text-yellow-300">'Mot'</span>, <span class="text-yellow-300">'Noteworm'</span>, <span class="text-yellow-300">'Wilsen'</span>],</p>
                                <p class="ml-6">stack: [<span class="text-yellow-300">'TS'</span>, <span class="text-yellow-300">'React'</span>, <span class="text-yellow-300">'Expo'</span>, <span class="text-yellow-300">'.NET'</span>],</p>
                                <p class="ml-6">github: <a href="https://github.com/nsWilfried/" target="_blank" rel="noopener" class="text-yellow-300 hover:underline">'nsWilfried'</a>,</p>
                                <p class="ml-6">location: <span class="text-yellow-300">'Granby, QC'</span>,</p>
                                <p>})</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- product stickers -->
                <ul class="header__animation stickers">
                    <li v-for="p in stickers" :key="p.name">
                        <a :href="p.link" target="_blank" rel="noopener" :title="p.name">
                            <img :src="'/logos/' + p.logo" :alt="p.name" width="88" height="88" />
                        </a>
                    </li>
                </ul>
            </section>
        </div>
    </div>
</template>
<script>
import Button from './Button.vue';
import Navbar from './Navbar.vue';
import { loadSlim } from "tsparticles-slim";

export default {
    components: { Button, Navbar },
    data() {
        return {
            particlesInit: async (engine) => { await loadSlim(engine) },
            stickers: [
                { name: "Yasori", logo: "yasori.svg", link: "https://yasori.llc" },
                { name: "Mot", logo: "mot.svg", link: "https://yasori.llc/products/mot" },
                { name: "Noteworm", logo: "noteworm.svg", link: "https://noteworm.app" },
                { name: "Wilsen", logo: "wilsen.svg", link: "https://wilsen.ai" },
                { name: "TheNode", logo: "thenode.svg", link: "https://github.com/nsWilfried/thenode.tech" },
            ],
        }
    },
}
</script>
<style lang="scss" scoped>
.header {
    min-height: calc(100vh - 100px);
    padding: 40px 0 80px;

    &__inner {
        width: min(1200px, 90%);
        position: relative;
        z-index: 1;
    }

    &__status {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        font-size: 13px;
        color: #5D6D7E;
        border: 1px solid #e5e7eb;
        background: rgba(255, 255, 255, .85);
        padding: 6px 14px;
        border-radius: 999px;
        margin-bottom: 24px;
    }

    &__dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #34d399;
        animation: pulse 2.2s infinite;
    }

    &__title {
        color: #2C3E50;
        font-weight: 800;
        letter-spacing: -0.03em;
        line-height: 1;
        font-size: clamp(38px, 7vw, 80px);
        margin-bottom: 16px;
    }

    &__subtitle {
        font-weight: 800;
        letter-spacing: -0.02em;
        line-height: 1.15;
        font-size: clamp(24px, 3.8vw, 46px);
        color: #2C3E50;
    }

    &__founder {
        color: #EC7063;

        a {
            text-decoration: underline;
            text-decoration-thickness: 3px;
            text-underline-offset: 6px;
        }
    }

    &__lede {
        max-width: 620px;
        color: #5D6D7E;
        font-size: 17px;
        line-height: 1.7;
        padding: 28px 0 36px;
    }

    &__link {
        color: #2C3E50;
        font-size: 16px;
        transition: color .2s;

        &:hover {
            color: #EC7063;
        }
    }
}

.code-card {
    width: 470px;
    background: #2C3E50;
    color: white;
    border-radius: 10px;
    font-family: 'Fira Code', monospace;
    font-size: 14px;
    line-height: 1.9;
    transform: skew(6deg, -5deg);
    transition: transform .4s ease;

    &:hover {
        transform: skew(0, 0) scale(1.02);
    }

    &__bar {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 12px 24px;
        border-bottom: 1px solid rgba(255, 255, 255, .08);

        span {
            width: 12px;
            height: 12px;
            border-radius: 50%;
        }

        em {
            margin-left: auto;
            font-style: normal;
            font-size: 12px;
            color: rgba(255, 255, 255, .45);
        }
    }

    &__body {
        padding: 20px 28px 24px;
    }
}

.stickers {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin-top: 72px;

    li:nth-child(odd) a {
        transform: rotate(-5deg);
    }

    li:nth-child(even) a {
        transform: rotate(4deg);
    }

    a {
        display: block;
        transition: transform .25s cubic-bezier(.2, .8, .2, 1);

        &:hover {
            transform: rotate(0) scale(1.1) !important;
        }
    }

    img {
        width: clamp(60px, 13vw, 88px);
        height: auto;
    }
}

@keyframes pulse {
    0% { box-shadow: 0 0 0 0 rgba(52, 211, 153, .6); }
    70%, 100% { box-shadow: 0 0 0 10px rgba(52, 211, 153, 0); }
}

@media (max-width: 800px) {
    .header {
        min-height: auto;
        padding: 24px 0 64px;
    }
    .stickers {
        margin-top: 48px;
    }
}
</style>
