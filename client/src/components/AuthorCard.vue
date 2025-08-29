<script setup lang="ts">
import type AuthorType from '@/types/Author';
import { computed } from 'vue';
const props = defineProps<{
    author: AuthorType
}>()

const authorField = computed(() => { return props.author.created_at >= props.author.updated_at ? 'Created: ' + new Date(props.author.created_at).toLocaleDateString() : 'Updated: ' + new Date(props.author.updated_at).toLocaleDateString()})


</script>

<template>
<div class="p-4">
    <div class="bg-base-100 rounded-box shadow-lg max-w-2xl mx-auto">
        <div class="p-4 hover:bg-base-200 transition-colors duration-200">
            <div class="flex justify-between items-center gap-4">
                <div class="flex-1 min-w-0">
                    <div class="text-lg font-bold text-base-content">
                        {{ author.name }} {{ author.surname }}
                    </div>
                    <div class="text-sm uppercase font-medium text-base-content/60 mt-1">
                        <span v-if="author.created_at >= author.updated_at">
                            Created: {{ new Date(author.created_at).toLocaleDateString() }}
                        </span>
                        <span v-else>
                            Updated: {{ new Date(author.updated_at).toLocaleDateString() }}
                        </span>
                    </div>
                </div>
                <div class="flex-shrink-0">
                    <button class="btn btn-outline btn-primary btn-sm hover:bg-primary hover:text-primary-content transition-colors">
                        Edit
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>
</template>