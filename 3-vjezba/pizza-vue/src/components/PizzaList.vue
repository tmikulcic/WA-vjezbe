<script setup>
import { t, sastojci } from '../composables/jezik.js';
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
    <h1 class="sr-only">{{ t('Jelovnik') }}</h1>
    <p v-if="greska" role="alert" class="mb-5 text-tomato">{{ t(greska) }}</p>
    <div class="flex flex-col gap-4">
        <article v-for="pizza in pizze" :key="pizza.id"
            class="pizza-card flex flex-col gap-5 rounded-lg border bg-cream p-6 md:flex-row md:items-center md:gap-8"
            :class="odabrana_pizza?.id === pizza.id ? 'border-basil ring-1 ring-basil' : 'border-sand'">
            <div class="min-w-0 flex-1">
                <h2 class="text-2xl font-bold text-tomato">{{ pizza.naziv }}</h2>
                <p class="mt-3 text-muted">{{ sastojci(pizza) }}</p>
            </div>
            <div class="flex justify-between gap-5 md:shrink-0 md:gap-8">
                <div v-for="(cijena, velicina) in pizza.cijene" :key="velicina" class="flex flex-col gap-1 text-center">
                    <span class="capitalize text-muted">{{ t(velicina) }}</span>
                    <span class="whitespace-nowrap font-semibold">{{ cijena.toFixed(2) }} €</span>
                </div>
            </div>
            <div class="flex shrink-0 items-center gap-5">
                <RouterLink :to="'/pizze/' + encodeURIComponent(pizza.naziv)" class="handwritten text-[20px] text-basil underline">{{ t('Detalji') }}</RouterLink>
                <button class="handwritten text-[20px] text-tomato underline" @click="odabrana_pizza = pizza">{{ t('Odaberi') }}</button>
            </div>
        </article>
    </div>
    <OrderFooter :pizze="pizze" :odabrana-pizza="odabrana_pizza" @close="odabrana_pizza = null" />
</template>
