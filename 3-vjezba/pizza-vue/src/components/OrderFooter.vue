<script setup>
import { t, sastojci } from '../composables/jezik.js';
import { ref, computed, watch } from 'vue';
import axios from 'axios';

const props = defineProps({ odabranaPizza: Object, pizze: Array });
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
const modal = ref(null);
const indeksUredivanja = ref(null);
const aktivnaPizza = computed(() => indeksUredivanja.value === null
    ? props.odabranaPizza
    : props.pizze.find(pizza => pizza.naziv === narucene_pizze.value[indeksUredivanja.value]?.naziv));

watch(aktivnaPizza, pizza => {
    const stavka = narucene_pizze.value[indeksUredivanja.value];
    odabranaVelicina.value = stavka?.velicina || 'mala';
    kolicina.value = stavka?.kolicina || 1;
    if (pizza) {
        modal.value.showModal();
    } else {
        modal.value.close();
    }
}, { flush: 'post' });

const ukupna_cijena_stavke = computed(() =>
    (aktivnaPizza.value?.cijene[odabranaVelicina.value] || 0) * kolicina.value);
const ukupno = computed(() => narucene_pizze.value.reduce((zbroj, stavka) =>
    zbroj + stavka.cijena * stavka.kolicina, 0));

function zatvoriModal() {
    indeksUredivanja.value = null;
    modal.value.close();
    emit('close');
}

function urediStavku(index) {
    indeksUredivanja.value = index;
}

function zatvoriNaOverlay(event) {
    if (event.target !== modal.value) return;
    const okvir = modal.value.getBoundingClientRect();
    if (event.clientX < okvir.left || event.clientX > okvir.right ||
        event.clientY < okvir.top || event.clientY > okvir.bottom) {
        zatvoriModal();
    }
}

function dodajUNarudzbu() {
    const stavka = {
        naziv: aktivnaPizza.value.naziv,
        velicina: odabranaVelicina.value,
        kolicina: kolicina.value,
        cijena: aktivnaPizza.value.cijene[odabranaVelicina.value]
    };
    if (indeksUredivanja.value === null) {
        narucene_pizze.value.push(stavka);
    } else {
        narucene_pizze.value[indeksUredivanja.value] = stavka;
    }
    poruka.value = '';
    zatvoriModal();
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
    <Teleport to="body">
        <dialog ref="modal" aria-labelledby="pizza-modal-title" class="pizza-modal rounded-lg border border-sand bg-cream p-5 sm:p-8" @cancel.prevent="zatvoriModal" @click="zatvoriNaOverlay">
        <div v-if="aktivnaPizza">
            <div class="flex justify-between gap-4">
                <div>
                    <h2 id="pizza-modal-title" class="text-3xl font-bold text-tomato">{{ aktivnaPizza.naziv }}</h2>
                    <p class="mt-2 text-muted">{{ sastojci(aktivnaPizza) }}</p>
                </div>
                <button :aria-label="t('Zatvori odabir')" @click="zatvoriModal" class="flex size-12 shrink-0 items-center justify-center rounded-lg border border-sand text-tomato hover:bg-paper">
                    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                </button>
            </div>
            <div class="my-5 grid gap-6 sm:grid-cols-2 sm:gap-8">
                <fieldset>
                    <legend class="mb-3 font-bold">{{ t('Veličina') }}</legend>
                    <div class="space-y-2">
                        <label v-for="(cijena, velicina) in aktivnaPizza.cijene" :key="velicina"
                            class="flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3"
                            :class="odabranaVelicina === velicina ? 'border-basil bg-paper' : 'border-sand'">
                            <input v-model="odabranaVelicina" type="radio" name="velicina" :value="velicina" class="size-4 shrink-0 accent-basil" style="width: 1rem; margin: 0; padding: 0;" />
                            <span class="capitalize">{{ t(velicina) }}</span>
                            <span class="ml-auto font-semibold">{{ cijena.toFixed(2) }} €</span>
                        </label>
                    </div>
                </fieldset>
                <div class="flex flex-col items-start border-t border-sand pt-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8">
                    <p id="quantity-label" class="mb-3 font-bold">{{ t('Količina') }}</p>
                    <div role="group" aria-labelledby="quantity-label" class="quantity-stepper inline-flex items-center overflow-hidden rounded-lg border border-sand bg-cream">
                        <button :aria-label="t('Smanji količinu')" :disabled="kolicina === 1" class="size-12 text-2xl text-basil hover:bg-paper" @click="kolicina--">−</button>
                        <output aria-live="polite" class="flex h-12 min-w-14 items-center justify-center border-x border-sand bg-paper px-3 font-semibold tabular-nums">{{ kolicina }}</output>
                        <button :aria-label="t('Povećaj količinu')" class="size-12 text-2xl text-basil hover:bg-paper" @click="kolicina++">+</button>
                    </div>
                    <p class="mt-5 mb-4 flex w-full items-baseline justify-between gap-3">
                        <span class="text-muted">{{ t('Ukupno') }}</span>
                        <span class="text-2xl font-bold text-basil">{{ ukupna_cijena_stavke.toFixed(2) }} €</span>
                    </p>
                    <button class="mt-auto w-full rounded-lg bg-tomato px-4 py-3 font-bold text-white hover:bg-tomato-dark" @click="dodajUNarudzbu">{{ t(indeksUredivanja === null ? 'Dodaj u košaricu' : 'Spremi promjene') }}</button>
                </div>
            </div>
        </div>
        </dialog>
    </Teleport>

    <section v-if="narucene_pizze.length" class="order-panel mt-10 rounded-lg border border-sand bg-cream p-5 sm:p-8">
        <h2 class="mb-3 text-xl font-bold">{{ t('Košarica') }}</h2>
        <ul class="space-y-3">
            <li v-for="(stavka, index) in narucene_pizze" :key="index" class="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-paper p-3">
                <span>{{ stavka.naziv }} ({{ t(stavka.velicina) }}) × {{ stavka.kolicina }}</span>
                <span>{{ (stavka.cijena * stavka.kolicina).toFixed(2) }} €</span>
                <div class="flex items-center gap-4">
                    <button class="handwritten text-[20px] text-basil underline" @click="urediStavku(index)">{{ t('Uredi') }}</button>
                    <button class="handwritten text-[20px] text-tomato underline" @click="narucene_pizze.splice(index, 1)">{{ t('Ukloni') }}</button>
                </div>
            </li>
        </ul>
        <p class="mt-4 font-bold text-basil">{{ t('Ukupna cijena') }}: {{ ukupno.toFixed(2) }} €</p>

        <form v-if="narucene_pizze.length" class="mt-6" @submit.prevent="posaljiNarudzbu">
            <h2 class="mb-4 text-xl font-bold">{{ t('Podaci za dostavu') }}</h2>
            <div class="grid gap-4 sm:grid-cols-3">
                <label>{{ t('Prezime') }}<input v-model="prezime" required pattern=".*\S.*" autocomplete="family-name" /></label>
                <label>{{ t('Adresa') }}<input v-model="adresa" required pattern=".*\S.*" autocomplete="street-address" /></label>
                <label>{{ t('Telefon') }}<input v-model="telefon" required pattern=".*\S.*" type="tel" autocomplete="tel" /></label>
            </div>
            <button :disabled="slanje" class="mt-5 rounded-lg bg-tomato px-6 py-3 font-bold text-white">{{ t(slanje ? 'Slanje…' : 'Pošalji narudžbu') }}</button>
        </form>
    </section>
    <p v-if="poruka" role="status" class="mt-5 rounded-lg border p-4" :class="uspjeh ? 'border-basil text-basil' : 'border-tomato text-tomato'">{{ t(poruka) }}</p>
</template>
