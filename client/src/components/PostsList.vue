<script setup lang="ts">
import type postType from '@/types/Post';
import PostCard from './PostCard.vue';

defineProps<{
    posts: postType[]
}>()
const emit = defineEmits<{
    (e: "updatedPost", id: number) : void
}>()
</script>

<template>
    <PostCard v-for="post in posts" :post="post" @updatedPost="(event) => $emit('updatedPost', event)"/>
</template>

<style> 
</style>