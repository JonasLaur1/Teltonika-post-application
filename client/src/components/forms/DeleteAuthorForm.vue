<script lang="ts" setup>
import type Author from '@/types/Author';
const props = defineProps<{
    onSubmit: (id: number) => void
    closeModal: () => void
    author: Author
}>()
</script>

<template>
  <div class="max-w-md mx-auto mt-10 p-6 rounded-2xl bg-base-100 shadow-xl text-center space-y-6">
    <h2 class="text-2xl font-bold text-error">
      Delete Author
    </h2>

    <p class="text-base text-base-content/70">
      Are you sure you want to remove {{ props.author.name }} {{props.author.surname}}? This action cannot be undone.
    </p>

    <div class="flex justify-center gap-4 pt-4">
      <button class="btn btn-outline btn-primary px-6" @click="props.closeModal()">
        Cancel
      </button>
      <button class="btn btn-error px-6 text-white" @click="props.onSubmit(props.author.id)">
        Confirm
      </button>
    </div>
  </div>
</template>

<style></style>
