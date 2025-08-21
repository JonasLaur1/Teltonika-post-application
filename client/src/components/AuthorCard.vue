<script setup lang="ts">
import type AuthorType from '@/types/author';

defineProps<{
    author: AuthorType
}>()

</script>

<template>
<div class="p-4">
    <ul class="list bg-base-100 rounded-box shadow-lg max-w-2xl mx-auto">
      <li 
        class="list-row p-4 hover:bg-base-200 transition-colors duration-200 border-b border-base-300 last:border-b-0"
      >
        <div class="flex justify-between items-center">
          <div class="flex-1">
            <div class="text-lg font-bold text-base-content">
              {{ author.name }} {{ author.surname }}
            </div>
            <div class="text-sm uppercase font-medium text-base-content/60 mt-1">
              <span v-if="author.created_at  >= author.updated_at">
                Created: {{ new Date(author.created_at).toLocaleDateString() }}
              </span>
              <span v-else>
                Updated: {{ new Date(author.updated_at).toLocaleDateString() }}
              </span>
            </div>
          </div>
          <button class="ml-5 btn btn-outline btn-primary btn-sm hover:bg-primary hover:text-primary-content transition-colors">
            Edit
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>