<script setup lang="ts">
import type AuthorType from "@/types/Author";
import AuthorCard from "./AuthorCard.vue";
defineProps<{
  authors: AuthorType[];
}>();
const emit = defineEmits<{
    (e: "updatedAuthor", id: number) : void
}>()

</script>

<template>
<AuthorCard v-for="author in authors" :author="author" @updatedAuthor="(event) => $emit('updatedAuthor', event)"/>
</template>