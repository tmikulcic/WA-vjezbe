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
    <div class="menu-heading mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
            <p class="eyebrow">Iz naše peći, na vaš stol</p>
            <h1 class="menu-title mt-1 text-4xl font-semibold">Naše pizze</h1>
        </div>
        <p class="handwritten text-2xl text-basil">Dobar tek!</p>
    </div>
    <p v-if="greska" role="alert" class="mb-5 text-tomato">{{ greska }}</p>
    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <article v-for="pizza in pizze" :key="pizza.id"
            class="pizza-card rounded-lg border bg-cream p-6"
            :class="odabrana_pizza?.id === pizza.id ? 'border-basil ring-1 ring-basil' : 'border-sand'">
            <h2 class="text-2xl font-bold text-tomato">{{ pizza.naziv }}</h2>
            <p class="mt-3 min-h-12 text-muted">{{ pizza.sastojci.join(', ') }}</p>
            <div class="my-4 space-y-2">
                <p v-for="(cijena, velicina) in pizza.cijene" :key="velicina" class="flex justify-between">
                    <span class="capitalize">{{ velicina }}</span><span>{{ cijena.toFixed(2) }} €</span>
                </p>
            </div>
            <div class="flex items-center justify-between gap-3">
                <button class="rounded-lg bg-tomato px-4 py-2 font-bold text-white hover:bg-tomato-dark" @click="odabrana_pizza = pizza">Odaberi</button>
                <RouterLink :to="'/pizze/' + encodeURIComponent(pizza.naziv)" class="text-basil underline">Detalji</RouterLink>
            </div>
        </article>
    </div>
    <OrderFooter :odabrana-pizza="odabrana_pizza" @close="odabrana_pizza = null" />
</template>
