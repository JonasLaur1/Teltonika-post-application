<script setup lang="ts">
</script>

<template>
    <div class="flex flex-col items-center justify-center min-h-screen text-center bg-base-200">
        <h1 class="text-6xl font-bold text-error">404</h1>
        <p class="mt-4 text-lg text-base-content">Sorry, the page you're looking for does not exist</p>
        <router-link to="posts">
            <button class="btn btn-primary mt-4">Return to Posts page</button>
        </router-link>
    </div>
</template>

<style>
</style>