<script setup>
import Header from './components/Header.vue';
</script>

<template>
    <Header />
    <main class="main-content border-t-3 border-basil py-8">
        <RouterView />
    </main>
</template>
