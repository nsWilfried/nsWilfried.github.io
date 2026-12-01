<template>
    <div class="overlay">
        <Logo />
    </div>
    <!-- portfolio page -->
    <div class="index w-full h-auto">
        <Header />
        <About />
        <Yasori />
        <Experience />
        <Project />
        <Education />
        <Contact />
    </div>
</template>
<script>
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger";
import Header from "@/components/Header.vue";
import About from "@/components/About.vue";
import Yasori from "@/components/Yasori.vue";
import Experience from "@/components/Experience.vue";
import Project from "@/components/Project.vue";
import Education from "@/components/Education.vue";
import Contact from "@/components/Contact.vue";
import Logo from "@/components/Logo.vue";

gsap.registerPlugin(ScrollTrigger)

export default {
    components: { Header, About, Yasori, Experience, Project, Education, Contact, Logo },
    mounted() {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

        if (reduce) {
            gsap.set(".overlay", { display: "none" })
            return
        }

        gsap.timeline()
            .to(".overlay", { duration: 1.4, yPercent: -100, ease: "expo.inOut" })
            .from(".navbar__links li, .navbar__resume", { opacity: 0, y: 16, duration: 0.3, ease: "expo.out", stagger: 0.06 }, "-=0.3")
            .from(".header__animation", { opacity: 0, y: 20, duration: 0.5, ease: "expo.out", stagger: 0.12 }, "-=0.2")

        // Apparition au scroll : titres, puis les blocs de chaque section
        const reveal = (targets, trigger, stagger = 0.15) => {
            gsap.from(targets, {
                y: 24,
                opacity: 0,
                duration: 0.9,
                ease: "expo.out",
                stagger,
                scrollTrigger: { trigger, start: "top 82%" },
            })
        }

        reveal(".about", ".about__title", 0)
        reveal(".yasori__title, .yasori-section .section__lede", ".yasori__title")
        reveal(".studio, .products .card", ".studio")
        reveal(".experience__title", ".experience__title", 0)
        reveal(".experience .job", ".experience__title", 0.2)
        reveal(".projects__title, #projects .section__lede", ".projects__title")
        reveal(".project", ".projects__content", 0.1)
        reveal(".education__title, .school", ".education__title")
        reveal(".contact__title, .contact__description, .contact__content", ".contact__title")
    },
}
</script>
<style lang="scss">
@import "../assets/scss/variables";

.overlay {
    width: 100%;
    height: 100vh;
    background-color: white;
    position: fixed;
    inset: 0;
    z-index: 100000;
    display: flex;
    justify-content: center;
    align-items: center;
}

html {
    scroll-behavior: smooth;
    scroll-padding-top: 90px;
}

.index {
    background-color: $ligth-bg;
    font-family: $primary-font;
    overflow-x: clip;
}

body {
    background-color: #ddd;
    padding: 24px;
    height: auto;
}

@media (max-width: 1320px) {
    body {
        background-color: white;
        padding: 0;
    }
}
</style>
