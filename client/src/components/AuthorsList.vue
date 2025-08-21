<script setup lang="ts">
import type AuthorType from '@/types/author';
import AuthorCard from './AuthorCard.vue';
defineProps<{
    authors: AuthorType[];
}>()
</script>

<template>
<AuthorCard v-for="author in authors" :author="author"/>
</template>