<template>
    <div id="about" class="section">
        <div class="section__inner about grid lg:grid-cols-2 gap-16 items-center">
            <div>
                <h1 class="section__title about__title">01.<span> About</span></h1>

                <div class="about__text secondary-font">
                    <p>
                        Bonjour ! Je suis <strong>Wilfried</strong>, <strong>développeur Full Stack</strong> basé à
                        Granby, au Québec. Ma passion a commencé en 2017 avec du HTML/CSS et un tout premier projet :
                        le site vitrine de mon lycée.
                    </p>
                    <p>
                        Depuis, j'ai travaillé sur des applications web à fort achalandage chez
                        <strong>Hubelia</strong>, sur une plateforme de gestion de pharmacies chez <strong>Kwiko</strong>
                        (.NET et React), et en soutien informatique chez <strong>Groupe Maskatel</strong>. Je termine
                        en parallèle mon DEC en informatique au Cégep de Granby.
                    </p>
                    <p>
                        Aujourd'hui, je construis mes propres produits avec
                        <a href="https://yasori.llc" target="_blank" rel="noopener" class="text-red-400 underline">@Yasori</a>,
                        mon studio indépendant : des apps mobiles et des outils SaaS, de l'idée jusqu'à la mise en
                        ligne, avec l'IA (Claude Code, Cursor) comme copilote au quotidien.
                    </p>
                </div>

                <div class="pt-4">
                    <Button text="Me contacter" :blank="false" link="#contact" />
                </div>
            </div>

            <div class="flex justify-center items-center skills">
                <Skills />
            </div>
        </div>
    </div>
</template>
<script>
import Skills from "./Skills.vue"
import Button from "./Button.vue"
export default {
    components: { Skills, Button },
}
</script>
<style lang="scss">
.about {
    &__text {
        color: #5D6D7E;
        line-height: 1.8;

        p {
            padding-bottom: 20px;
        }

        strong {
            color: #2C3E50;
        }
    }
}

.skills {
    overflow: hidden;
    padding: 20px 0;
}
</style>
