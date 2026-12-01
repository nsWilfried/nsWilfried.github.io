import Index from "../pages/index.vue"
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    { path: "/", component: Index },
    { path: "/resume", redirect: () => { window.location.href = "/Wilfried_Nsoukpoe_CV.pdf"; return "/" } },
    { path: '/:pathMatch(.*)*', name: 'NotFound', redirect: '/' },
]

export default createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to) {
        if (to.hash) return { el: to.hash, behavior: 'smooth', top: 90 }
        return { top: 0 }
    },
})
