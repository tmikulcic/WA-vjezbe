<script setup>
import Header from './components/Header.vue';
</script>

<template>
    <Header />
    <main class="page-container border-t-3 border-basil py-8">
        <RouterView />
    </main>
</template>
