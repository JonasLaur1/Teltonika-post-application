<script setup lang="ts">
import postsService from "@/services/postsService";
import type postType from "@/types/Post";
import { onMounted, ref } from "vue";
import { useNotificationStore } from "@/store/NotificationStore";
import { useRoute, useRouter } from "vue-router";
import { useAuthStore } from "@/store/AuthStore";
import Modal from "@/components/Modal.vue";
import EditPostForm from "@/components/forms/EditPostForm.vue";
import DeletePostForm from "@/components/forms/DeletePostForm.vue";

const post = ref<postType | null>(null);
const authStore = useAuthStore();
const notificationStore = useNotificationStore();
const route = useRoute();
const router = useRouter();
const postId = Number(route.params.id);
const activeModal = ref<"edit" | "delete" | null>(null);

const openEditModal = () => (activeModal.value = "edit");
const openDeleteModal = () => (activeModal.value = "delete");
const closeModal = () => (activeModal.value = null);

async function getPost(id: number) {
  try {
    const data = await postsService.getPostById(id);
    post.value = data;
  } catch (error: any) {
    router.push({
      name: "NotFound",
    });
    notificationStore.addErrorNotification(error);
  }
}

async function editPost(values: { title: string; content: string; id: number }) {
  const trimmedTitle = values.title.replace(/\s+/g, " ").trim();
  const trimmedContent = values.content.replace(/\s+/g, " ").trim();
  try {
    if (post.value?.title === trimmedTitle && post.value.body === trimmedContent) {
      notificationStore.addSuccessNotification("Nothing to update");
      closeModal();
      return;
    }
    if (!authStore.token) {
      notificationStore.addSuccessNotification("Unauthorized");
      return;
    }
    const response = await postsService.editPost(trimmedTitle, trimmedContent, values.id);
    notificationStore.addSuccessNotification("Successfully updated post");
    getPost(values.id);
    closeModal();
  } catch (error) {
    notificationStore.addErrorNotification(String(error));
    closeModal();
  }
}

async function deletePost(id: number) {
  try {
    const response = await postsService.deletePost(id);
    closeModal();
    notificationStore.addSuccessNotification("Successfully deleted post");
    router.push({
      name: "posts",
    });
  } catch (error) {
    if (String(error) === "Not found") {
      router.push({
        name: "posts",
      });
    }
    closeModal();
    notificationStore.addErrorNotification(String(error));
  }
}

onMounted(() => {
  getPost(postId);
});
</script>

<template>
  <Modal :modalState="!!activeModal" @closeModal="closeModal">
    <template v-if="activeModal === 'edit'">
      <EditPostForm v-if="post" :post="post" :onSubmit="editPost" />
    </template>
    <template v-if="activeModal === 'delete'">
      <DeletePostForm v-if="post" :post="post" :onSubmit="deletePost" :closeModal="closeModal" />
    </template>
  </Modal>
  <div class="min-h-screen dark:bg-gray-900 p-6">
    <div class="max-w-4xl mx-auto">
      <article v-if="post" class="bg-base-100 rounded-box shadow-lg">
        <div class="p-8 border-b border-base-300 flex items-center">
          <h1 class="text-4xl font-bold text-base-content mb-4 break-words flex-1">
            {{ post.title }}
          </h1>
          <div class="flex gap-2 ml-auto">
            <button
              class="btn btn-outline btn-primary btn-sm hover:bg-primary hover:text-primary-content transition-colors"
              @click="openEditModal"
            >
              Edit
            </button>
            <button
              class="btn btn-outline btn-error btn-sm hover:bg-error hover:text-error-content transition-colors"
              @click="openDeleteModal"
            >
              Delete
            </button>
          </div>
        </div>
        <div class="p-8 border-b border-base-300">
          <div class="flex items-center gap-4 text-base-content/70">
            <div>
              <p class="font-semibold text-lg text-base-content">
                {{ post.author?.name }} {{ post.author?.surname }}
              </p>
              <p class="text-sm text-base-content/60">Author</p>
            </div>
            <div class="divider divider-horizontal"></div>
            <div class="text-sm">
              <p class="font-medium text-base-content/80">
                <span v-if="post.created_at >= post.updated_at">
                  Published: {{ new Date(post.created_at).toLocaleDateString() }}
                </span>
                <span v-else> Updated: {{ new Date(post.updated_at).toLocaleDateString() }} </span>
              </p>
            </div>
          </div>
        </div>

        <div class="p-8">
          <div class="prose prose-lg max-w-none text-base-content">
            <p class="text-lg leading-relaxed whitespace-pre-wrap break-words">
              {{ post.body }}
            </p>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped></style>
