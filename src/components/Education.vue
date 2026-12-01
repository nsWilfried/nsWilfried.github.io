<template>
    <div id="education" class="section">
        <div class="section__inner education">
            <h1 class="section__title education__title">05.<span> {{ $t('Formation', 'Education') }}</span></h1>

            <div class="divide-y divide-gray-100">
                <div v-for="(s, i) in schools" :key="i" class="school job">
                    <div class="job__meta">
                        <span class="job__role">{{ $t(s.diploma) }}</span>
                        <span v-if="s.date" class="job__date secondary-font">{{ $t(s.date) }}</span>
                    </div>
                    <div>
                        <a :href="s.link" target="_blank" rel="noopener" class="job__company">@{{ s.name }}</a>
                        <p class="secondary-font school__text">{{ $t(s.text) }}</p>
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
                    diploma: { fr: "DEC en Techniques de l'informatique", en: "DEC in Computer Science Technology" },
                    date: { fr: "En cours", en: "In progress" },
                    name: "Cégep de Granby",
                    link: "https://cegepgranby.ca/",
                    text: { fr: "Diplôme d'études collégiales en informatique, en parallèle de mon travail de développeur.", en: "Québec college diploma in computer science, alongside my work as a developer." },
                },
                {
                    diploma: { fr: "Études universitaires en informatique", en: "University studies in computer science" },
                    name: "UCAO",
                    link: "https://ucao.org",
                    text: { fr: "Délégué de ma promotion. Premiers projets professionnels réalisés en parallèle des cours.", en: "Class representative. First professional projects built alongside my classes." },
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
    font-size: 16px;
}
</style>
