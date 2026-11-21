<script setup>
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';

const route = useRoute();
const pizza = ref(null);
const greska = ref('');

watch(() => route.params.naziv, async naziv => {
    pizza.value = null;
    greska.value = '';
    try {
        const odgovor = await axios.get('http://localhost:3000/pizze/' + encodeURIComponent(naziv));
        pizza.value = odgovor.data;
    } catch (error) {
        greska.value = error.response?.data.message || 'Nije moguće dohvatiti detalje pizze.';
    }
}, { immediate: true });
</script>

<template>
    <RouterLink to="/" class="text-orange-300 underline">Natrag na popis</RouterLink>
    <p v-if="greska" role="alert" class="mt-6 text-red-300">{{ greska }}</p>
    <article v-if="pizza" class="mt-6 max-w-xl rounded-xl border border-slate-700 bg-slate-800 p-6">
        <h1 class="text-3xl font-bold text-orange-400">{{ pizza.naziv }}</h1>
        <p class="mt-2 text-slate-400">Broj pizze: {{ pizza.id }}</p>
        <h2 class="mt-6 text-xl font-bold">Sastojci</h2>
        <p class="mt-2 text-slate-300">{{ pizza.sastojci.join(', ') }}</p>
        <h2 class="mt-6 mb-3 text-xl font-bold">Cijene</h2>
        <p v-for="(cijena, velicina) in pizza.cijene" :key="velicina" class="mb-2 flex justify-between">
            <span class="capitalize">{{ velicina }}</span><span>{{ cijena.toFixed(2) }} €</span>
        </p>
    </article>
</template>
