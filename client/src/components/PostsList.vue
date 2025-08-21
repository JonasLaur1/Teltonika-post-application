<script setup lang="ts">
import type postType from '@/types/post';
import PostCard from './PostCard.vue';

defineProps<{
    posts: postType[]
}>()

</script>

<template>
    <PostCard v-for="post in posts" :post="post"/>
</template>

<style> 
</style>