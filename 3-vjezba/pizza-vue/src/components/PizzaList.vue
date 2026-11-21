<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import axios from 'axios';
import OrderFooter from './OrderFooter.vue';

const pizze = ref([]);
const odabrana_pizza = ref(null);
const greska = ref('');

async function dohvatiPizze() {
    try {
        const odgovor = await axios.get('http://localhost:3000/pizze');
        pizze.value = odgovor.data;
    } catch (error) {
        greska.value = error.response?.data.message || 'Nije moguće dohvatiti pizze. Provjerite poslužitelj.';
    }
}

function zatvoriNaEscape(event) {
    if (event.key === 'Escape') odabrana_pizza.value = null;
}

onMounted(() => {
    dohvatiPizze();
    window.addEventListener('keydown', zatvoriNaEscape);
});
onUnmounted(() => window.removeEventListener('keydown', zatvoriNaEscape));
</script>

<template>
    <h1 class="mb-6 text-2xl font-bold">Naše pizze</h1>
    <p v-if="greska" role="alert" class="mb-5 text-red-300">{{ greska }}</p>
    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <article v-for="pizza in pizze" :key="pizza.id"
            class="rounded-xl border bg-slate-800 p-5"
            :class="odabrana_pizza?.id === pizza.id ? 'border-orange-400 ring-2 ring-orange-400' : 'border-slate-700'">
            <h2 class="text-xl font-bold text-orange-400">{{ pizza.naziv }}</h2>
            <p class="mt-3 min-h-12 text-slate-300">{{ pizza.sastojci.join(', ') }}</p>
            <div class="my-4 space-y-2">
                <p v-for="(cijena, velicina) in pizza.cijene" :key="velicina" class="flex justify-between">
                    <span class="capitalize">{{ velicina }}</span><span>{{ cijena.toFixed(2) }} €</span>
                </p>
            </div>
            <div class="flex items-center justify-between gap-3">
                <button class="rounded-lg bg-orange-500 px-4 py-2 font-bold text-slate-950 hover:bg-orange-400" @click="odabrana_pizza = pizza">Odaberi</button>
                <RouterLink :to="'/pizze/' + encodeURIComponent(pizza.naziv)" class="text-orange-300 underline">Detalji</RouterLink>
            </div>
        </article>
    </div>
    <OrderFooter :odabrana-pizza="odabrana_pizza" @close="odabrana_pizza = null" />
</template>
