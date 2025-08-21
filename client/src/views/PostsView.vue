<script setup lang="ts">
import Notification from '@/components/Notification.vue';
import { useNotificationStore } from '@/store/NotificationStore';
import postsService from '@/services/postsService';
import type postType from '@/types/post';
import PostsList from '@/components/PostsList.vue';
import { onMounted, ref } from 'vue';
const notificationStore = useNotificationStore()
const posts = ref<postType[]>([])

async function fetchPosts(){
    try{
        const data = await postsService.getPostsWithAuthor()
        posts.value = data
    } catch (error:any) {
      notificationStore.addErrorNotification(error);
  }
}

onMounted(() =>{
    fetchPosts()
}
)
</script>

<template>
      <div class="min-h-screen bg-gray-900 text-white p-6">
    <div class="max-w-2xl mx-auto">
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-3xl font-bold">Posts</h1>
        <button class="btn btn-primary btn-md hover:bg-primary-focus transition-colors">
            Add New Post
        </button>
      </div>
      <PostsList :posts="posts" v-if="posts.length > 0"/>
      <p v-else class="text-center text-lg font-medium text-gray-400 py-10">No posts found</p>
    </div>
  </div>
</template>

<style>
</style>