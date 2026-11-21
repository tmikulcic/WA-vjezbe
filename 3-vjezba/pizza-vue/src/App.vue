<script setup>
import Header from './components/Header.vue';
</script>

<template>
    <Header />
    <main class="mx-auto max-w-6xl px-5 py-8">
        <RouterView />
    </main>
</template>
