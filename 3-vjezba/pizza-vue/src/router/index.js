import { createRouter, createWebHistory } from 'vue-router';
import PizzaList from '../components/PizzaList.vue';
import PizzaDetails from '../components/PizzaDetails.vue';

export default createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: PizzaList },
        { path: '/pizze/:naziv', component: PizzaDetails }
    ]
});
