<script setup>
import { t, sastojci } from '../composables/jezik.js';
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
    <RouterLink to="/" class="handwritten text-[20px] text-basil underline"><span aria-hidden="true">← </span>{{ t('Natrag na popis') }}</RouterLink>
    <p v-if="greska" role="alert" class="mt-6 text-tomato">{{ t(greska) }}</p>
    <article v-if="pizza" class="mt-6 rounded-lg border border-sand bg-cream p-6">
        <h1 class="mb-6 text-3xl font-bold text-tomato">{{ pizza.naziv }} <span class="font-normal text-muted">({{ pizza.id }})</span></h1>
        <div class="grid gap-8 sm:grid-cols-2">
            <div>
                <h2 class="text-xl font-bold">{{ t('Sastojci') }}</h2>
                <p class="mt-2 text-muted">{{ sastojci(pizza) }}</p>
            </div>
            <div class="border-t border-sand pt-6 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8">
                <h2 class="mb-3 text-xl font-bold">{{ t('Cijene') }}</h2>
                <p v-for="(cijena, velicina) in pizza.cijene" :key="velicina" class="mb-2 flex justify-between gap-4">
                    <span class="capitalize">{{ t(velicina) }}</span><span>{{ cijena.toFixed(2) }} €</span>
                </p>
            </div>
        </div>
    </article>
</template>
