<script setup lang="ts">
import authorsService from "@/services/authorsService"
import { onMounted, ref } from "vue"
import { useNotificationStore } from "@/store/NotificationStore"
import type AuthorType from "@/types/author"
import AuthorsList from "@/components/AuthorsList.vue"

const notificationStore = useNotificationStore()
const authors = ref<AuthorType[]>([])
async function fetchAuthors() {
  try {
    const data = await authorsService.getAuthors()
    authors.value = data
  } catch (error) {
    notificationStore.addErrorNotification(String(error));
  }
}
onMounted(() => {
    fetchAuthors()
})
</script>

<template>
  <div class="min-h-screen bg-gray-900 text-white p-6">
    <div class="max-w-2xl mx-auto">
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-3xl font-bold">Authors</h1>
        <button class="btn btn-primary btn-md hover:bg-primary-focus transition-colors">
          Add New Author
        </button>
      </div>
      <AuthorsList :authors="authors" v-if="authors.length > 0"/>
      <p v-else class="text-center text-lg font-medium text-gray-400 py-10">No authors found</p>
    </div>
  </div>
</template>

<style>
</style>