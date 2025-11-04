import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import PackagesView from '../views/PackagesView.vue';
import AboutView from '../views/AboutView.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/packages', name: 'packages', component: PackagesView },
    { path: '/about', name: 'about', component: AboutView }
  ]
});

export default router;