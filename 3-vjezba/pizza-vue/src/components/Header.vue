<script setup>
import { jezik, t } from '../composables/jezik.js';
import hrvatskaZastava from 'flag-icons/flags/4x3/hr.svg';
import britanskaZastava from 'flag-icons/flags/4x3/gb.svg';
</script>

<template>
    <header class="pizzeria-header page-container pt-7 pb-8 text-center">
        <div>
            <div role="group" :aria-label="jezik === 'hr' ? 'Jezik' : 'Language'" class="mb-3 flex justify-end gap-3 text-base">
                <button @click="jezik = 'hr'" aria-label="Hrvatski" title="Hrvatski" :aria-pressed="jezik === 'hr'" class="block p-0">
                    <img :src="hrvatskaZastava" alt="" class="block h-6 w-auto outline-2" :class="jezik === 'hr' ? 'outline-basil' : 'outline-transparent'" />
                </button>
                <button @click="jezik = 'en'" aria-label="English" title="English" :aria-pressed="jezik === 'en'" class="block p-0">
                    <img :src="britanskaZastava" alt="" class="block h-6 w-auto outline-2" :class="jezik === 'en' ? 'outline-basil' : 'outline-transparent'" />
                </button>
            </div>
            <p class="eyebrow">Pizzeria · Cucina italiana</p>
            <RouterLink to="/" class="brand-title block text-tomato">Pizza Express</RouterLink>
            <p class="handwritten mt-1 text-2xl text-basil">{{ t('Odaberi pizzu i naruči dostavu.') }}</p>
        </div>
    </header>
</template>
