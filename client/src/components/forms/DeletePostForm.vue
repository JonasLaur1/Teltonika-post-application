<script lang="ts" setup>
import type Post from '@/types/Post';
const props = defineProps<{
    onSubmit: (id: number) => void
    closeModal: () => void
    post: Post
}>()
</script>

<template>
  <div class="max-w-md mx-auto mt-10 p-6 rounded-2xl bg-base-100 shadow-xl text-center space-y-6">
    <h2 class="text-2xl font-bold text-error">
      Delete Post
    </h2>

    <p class="text-base text-base-content/70">
      Are you sure you want to remove "{{ props.post.title }}"? This action cannot be undone.
    </p>

    <div class="flex justify-center gap-4 pt-4">
      <button class="btn btn-outline btn-primary px-6" @click="props.closeModal()">
        Cancel
      </button>
      <button class="btn btn-error px-6 text-white" @click="props.onSubmit(props.post.id)">
        Confirm
      </button>
    </div>
  </div>
</template>

<style></style>
