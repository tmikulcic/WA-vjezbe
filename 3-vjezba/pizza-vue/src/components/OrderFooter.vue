<script setup>
import { ref, computed } from 'vue';
import axios from 'axios';

const props = defineProps({ odabranaPizza: Object });
const emit = defineEmits(['close']);
const odabranaVelicina = ref('mala');
const kolicina = ref(1);
const narucene_pizze = ref([]);
const prezime = ref('');
const adresa = ref('');
const telefon = ref('');
const poruka = ref('');
const uspjeh = ref(false);
const slanje = ref(false);

const ukupna_cijena_stavke = computed(() =>
    (props.odabranaPizza?.cijene[odabranaVelicina.value] || 0) * kolicina.value);
const ukupno = computed(() => narucene_pizze.value.reduce((zbroj, stavka) =>
    zbroj + stavka.cijena * stavka.kolicina, 0));

function dodajUNarudzbu() {
    narucene_pizze.value.push({
        naziv: props.odabranaPizza.naziv,
        velicina: odabranaVelicina.value,
        kolicina: kolicina.value,
        cijena: props.odabranaPizza.cijene[odabranaVelicina.value]
    });
    poruka.value = '';
}

async function posaljiNarudzbu() {
    slanje.value = true;
    poruka.value = '';
    try {
        const odgovor = await axios.post('http://localhost:3000/narudzbe', {
            narucene_pizze: narucene_pizze.value.map(stavka => ({
                naziv: stavka.naziv, velicina: stavka.velicina, kolicina: stavka.kolicina
            })),
            podaci_dostava: { prezime: prezime.value.trim(), adresa: adresa.value.trim(), telefon: telefon.value.trim() }
        });
        poruka.value = odgovor.data.message;
        uspjeh.value = true;
        narucene_pizze.value = [];
    } catch (error) {
        poruka.value = error.response?.data.message || 'Poslužitelj nije dostupan. Pokušajte ponovno.';
        uspjeh.value = false;
    } finally {
        slanje.value = false;
    }
}
</script>

<template>
    <section class="mt-8 rounded-xl border border-slate-600 bg-slate-800 p-5 sm:p-6">
        <div v-if="odabranaPizza">
            <div class="flex justify-between gap-4">
                <h2 class="text-xl font-bold">{{ odabranaPizza.naziv }}</h2>
                <button aria-label="Zatvori odabir" @click="emit('close')" class="px-2 text-2xl">×</button>
            </div>
            <div class="my-4 flex flex-wrap gap-3">
                <button v-for="(cijena, velicina) in odabranaPizza.cijene" :key="velicina"
                    @click="odabranaVelicina = velicina" class="rounded-lg border px-3 py-2 capitalize"
                    :class="odabranaVelicina === velicina ? 'border-orange-400 bg-orange-500 text-slate-950' : 'border-slate-500'">
                    {{ velicina }} · {{ cijena.toFixed(2) }} €
                </button>
            </div>
            <div class="flex flex-wrap items-center gap-4">
                <button aria-label="Smanji količinu" class="rounded bg-slate-700 px-4 py-2" @click="kolicina > 1 ? kolicina-- : kolicina = 1">−</button>
                <span>{{ kolicina }}</span>
                <button aria-label="Povećaj količinu" class="rounded bg-slate-700 px-4 py-2" @click="kolicina++">+</button>
                <span>Ukupno: {{ ukupna_cijena_stavke.toFixed(2) }} €</span>
                <button class="rounded-lg bg-orange-500 px-4 py-2 font-bold text-slate-950" @click="dodajUNarudzbu">Dodaj u košaricu</button>
            </div>
        </div>

        <h2 class="mt-6 mb-3 text-xl font-bold">Košarica</h2>
        <p v-if="!narucene_pizze.length" class="text-slate-300">Košarica je prazna.</p>
        <ul class="space-y-3">
            <li v-for="(stavka, index) in narucene_pizze" :key="index" class="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-900 p-3">
                <span>{{ stavka.naziv }} ({{ stavka.velicina }}) × {{ stavka.kolicina }}</span>
                <span>{{ (stavka.cijena * stavka.kolicina).toFixed(2) }} €</span>
                <button class="text-red-300 underline" @click="narucene_pizze.splice(index, 1)">Ukloni</button>
            </li>
        </ul>
        <p class="mt-4 font-bold text-orange-300">Ukupna cijena: {{ ukupno.toFixed(2) }} €</p>

        <form v-if="narucene_pizze.length" class="mt-6" @submit.prevent="posaljiNarudzbu">
            <h2 class="mb-4 text-xl font-bold">Podaci za dostavu</h2>
            <div class="grid gap-4 sm:grid-cols-3">
                <label>Prezime<input v-model="prezime" required pattern=".*\S.*" autocomplete="family-name" /></label>
                <label>Adresa<input v-model="adresa" required pattern=".*\S.*" autocomplete="street-address" /></label>
                <label>Telefon<input v-model="telefon" required pattern=".*\S.*" type="tel" autocomplete="tel" /></label>
            </div>
            <button :disabled="slanje" class="mt-5 rounded-lg bg-orange-500 px-6 py-3 font-bold text-slate-950">{{ slanje ? 'Slanje…' : 'Pošalji narudžbu' }}</button>
        </form>
        <p v-if="poruka" role="status" class="mt-5 rounded-lg border p-4" :class="uspjeh ? 'border-green-500 text-green-300' : 'border-red-400 text-red-300'">{{ poruka }}</p>
    </section>
</template>
