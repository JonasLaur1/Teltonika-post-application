<script setup lang="ts">
import type postType from '@/types/post';
import type AuthorType from '@/types/author';
import authorsService from '@/services/authorsService';
import { useNotificationStore } from '@/store/NotificationStore';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router'

const router = useRouter()

const notificationStore = useNotificationStore()
const author = ref<AuthorType | null>(null)

async function getAuthor(id: number){
    try{
        const data = await authorsService.getAuthorById(id)
        author.value = data
    }catch(error){
        notificationStore.addErrorNotification(String(error))
    }
}

function openDetails(post: postType){
    router.push({
        name: 'singlepost',
        params: {id: post.id}
    })
}

function editPost(){
  notificationStore.addSuccessNotification("Will open form to edit post in the future")
}

const props = defineProps<{
    post: postType
}>()

onMounted(()=> {
    getAuthor(props.post.authorId)
})
</script>

<template>
<div class="p-4 cursor-pointer" @click="openDetails(post)">
    <div class="bg-base-100 rounded-box shadow-lg max-w-2xl mx-auto">
        <div class="p-4 hover:bg-base-200 transition-colors duration-200 border-b border-base-300 last:border-b-0">
            <div class="flex justify-between items-center gap-4">
                <div class="flex-1 min-w-0">
                    <div class="text-lg font-bold text-base-content">
                        {{ post.title }}
                    </div>
                    <div class="text-base font-medium text-base-content mt-1" v-if="post.author?.name">
                        Author: {{ post.author?.name }} {{ post.author?.surname }}
                    </div>
                    <div class="text-base font-medium text-base-content mt-1" v-else>
                        Author unknown
                    </div>
                    <div class="text-sm uppercase font-medium text-base-content/60 mt-2">
                        <span v-if="post.created_at >= post.updated_at">
                            Created: {{ new Date(post.created_at).toLocaleDateString() }}
                        </span>
                        <span v-else>
                            Updated: {{ new Date(post.updated_at).toLocaleDateString() }}
                        </span>
                    </div>
                </div>
                <div class="flex-shrink-0">
                    <button @click.stop="editPost" class="btn btn-outline btn-primary btn-sm hover:bg-primary hover:text-primary-content transition-colors">
                        Edit
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>
</template>

<style scoped>
</style>