import {createRouter, createWebHistory} from "vue-router";
import HomePage from "@/HomePage.vue";
import ContentPage from "@/ContentPage.vue";

const routes = [
    {
        path: '/',
        name: 'Home',
        component: HomePage
    },
    {
        path: '/contentPage/:id',
        name: 'ContentPage',
        component: ContentPage,
        props: true
    }
]

export default createRouter({
    history: createWebHistory(),
    routes
})