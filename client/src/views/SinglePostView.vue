<script setup lang="ts">
import postsService from '@/services/postsService';
import type postType from '@/types/post';
import { onMounted, ref } from 'vue';
import { useNotificationStore } from '@/store/NotificationStore';
import { useRoute,useRouter } from 'vue-router'

const post = ref<postType | null>(null)
const notificationStore = useNotificationStore()
const route = useRoute()
const router = useRouter()
const postId = Number(route.params.id)


async function getPost(id: number){
    try{
        const data = await postsService.getPostByIdWithAuthor(id)
        post.value = data
    }catch(error:any){
        router.push({
            name: 'NotFound'
        })
        notificationStore.addErrorNotification(error)

    }
}

onMounted(() => {
    getPost(postId)
})
</script>

<template>
<div class="min-h-screen bg-gray-900 p-6">
    <div class="max-w-4xl mx-auto">
        <article v-if="post" class="bg-base-100 rounded-box shadow-lg">
            <div class="p-8 border-b border-base-300">
                <h1 class="text-4xl font-bold text-base-content mb-4">{{ post.title }}</h1>
                
                <div class="flex items-center gap-4 text-base-content/70">
                    <div>
                        <p class="font-semibold text-lg text-base-content">{{ post.author?.name }} {{ post.author?.surname }}</p>
                        <p class="text-sm text-base-content/60">Author</p>
                    </div>
                    
                    <div class="divider divider-horizontal"></div>
                    
                    <div class="text-sm">
                        <p class="font-medium text-base-content/80">
                            <span v-if="post.created_at >= post.updated_at">
                                Published: {{ new Date(post.created_at).toLocaleDateString() }}
                            </span>
                            <span v-else>
                                Updated: {{ new Date(post.updated_at).toLocaleDateString() }}
                            </span>
                        </p>
                    </div>
                </div>
            </div>
            
            <div class="p-8">
                <div class="prose prose-lg max-w-none text-base-content">
                    <p class="text-lg leading-relaxed whitespace-pre-wrap">{{ post.body }}</p>
                </div>
            </div>
        </article>
    </div>
</div>
</template>

<style scoped>
</style>