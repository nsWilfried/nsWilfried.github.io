<template>
    <div id="education" class="section">
        <div class="section__inner education">
            <h1 class="section__title education__title">05.<span> Education</span></h1>

            <div class="divide-y divide-gray-100">
                <div v-for="(s, i) in schools" :key="i" class="school job">
                    <div class="job__meta">
                        <span class="job__role">{{ s.diploma }}</span>
                        <span class="job__date secondary-font">{{ s.date }}</span>
                    </div>
                    <div>
                        <a :href="s.link" target="_blank" rel="noopener" class="job__company">@{{ s.name }}</a>
                        <p class="secondary-font school__text">{{ s.text }}</p>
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
            schools: [
                {
                    diploma: "DEC en Techniques de l'informatique",
                    date: "En cours",
                    name: "Cégep de Granby",
                    link: "https://cegepgranby.ca/",
                    text: "Diplôme d'études collégiales en informatique, en parallèle de mon travail de développeur.",
                },
                {
                    diploma: "Études universitaires en informatique",
                    date: "",
                    name: "UCAO",
                    link: "https://ucao.org",
                    text: "Délégué de ma promotion. Premiers projets professionnels réalisés en parallèle des cours.",
                },
            ],
        }
    },
}
</script>
<style lang="scss">
.school__text {
    color: #5D6D7E;
    line-height: 1.7;
    font-size: 15px;
}
</style>
