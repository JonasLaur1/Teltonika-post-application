<script setup lang="ts">
import type postType from "@/types/Post";
import type AuthorType from "@/types/Author";
import authorsService from "@/services/authorsService";
import { useNotificationStore } from "@/store/NotificationStore";
import { onMounted, ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/store/AuthStore";
import Modal from "./Modal.vue";
import EditPostForm from "./forms/EditPostForm.vue";
import DeletePostForm from "./forms/DeletePostForm.vue";
import postsService from "@/services/postsService";

const router = useRouter();

const notificationStore = useNotificationStore();
const authStore = useAuthStore();
const activeModal = ref<"edit" | "delete" | null>(null);

const openEditModal = () => (activeModal.value = "edit");
const openDeleteModal = () => (activeModal.value = "delete");
const closeModal = () => (activeModal.value = null);

function openDetails(post: postType) {
  router.push({
    name: "singlepost",
    params: { id: post.id },
  });
}

async function editPost(values: { title: string; content: string; id: number }) {
  const trimmedTitle = values.title.replace(/\s+/g, " ").trim();
  const trimmedContent = values.content.replace(/\s+/g, " ").trim();
  try {
    if (props.post.title === trimmedTitle && props.post.body === trimmedContent) {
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
    emit("updatedPost", values.id);
    closeModal();
  } catch (error) {
    notificationStore.addErrorNotification(String(error));
  }
}

async function deletePost( id: number ) {
  try{
    if(!localStorage.getItem("token")){
      notificationStore.addErrorNotification("Unauthorized")
      closeModal()
      return
    }
    const response = await postsService.deletePost(id);
    closeModal();
    notificationStore.addSuccessNotification("Successfully deleted post");
    emit("updatedPost", id);
  }catch(error){
    closeModal();
    notificationStore.addErrorNotification(String(error));
  }
}

const authorField = computed(() => {
  return props.post.created_at >= props.post.updated_at
    ? "Created: " + new Date(props.post.created_at).toLocaleDateString()
    : "Updated: " + new Date(props.post.updated_at).toLocaleDateString();
});

const emit = defineEmits<{
  (e: "updatedPost", id: number): void;
}>();

const props = defineProps<{
  post: postType;
}>();
</script>

<template>
  <Modal :modalState="!!activeModal" @closeModal="closeModal">
    <template v-if="activeModal === 'edit'">
      <EditPostForm :post="post" :onSubmit="editPost" />
    </template>
    <template v-if="activeModal === 'delete'">
      <DeletePostForm :post="post" :onSubmit="deletePost" :closeModal="closeModal"/>
    </template>
  </Modal>
  <div class="p-4 cursor-pointer" @click="openDetails(post)">
    <div class="bg-base-100 rounded-box shadow-lg max-w-2xl mx-auto">
      <div
        class="p-4 hover:bg-base-200 transition-colors duration-200 border-b border-base-300 last:border-b-0"
      >
        <div class="flex justify-between items-center gap-4">
          <div class="flex-1 min-w-0">
            <div class="text-lg font-bold text-base-content break-words">
              {{ post.title }}
            </div>
            <div class="text-base font-medium text-base-content mt-1" v-if="post.author?.name">
              Author: {{ post.author?.name }} {{ post.author?.surname }}
            </div>
            <div class="text-base font-medium text-base-content mt-1" v-else>Author unknown</div>
            <div class="text-sm uppercase font-medium text-base-content/60 mt-2">
              <span>
                {{ authorField }}
              </span>
            </div>
          </div>
          <div class="flex-shrink-0">
            <button
              @click.stop="openEditModal"
              v-if="authStore.token"
              class="btn btn-outline btn-primary btn-sm hover:bg-primary hover:text-primary-content transition-colors mr-2"
            >
              Edit
            </button>
            <button
              @click.stop="openDeleteModal"
              v-if="authStore.token"
              class="btn btn-outline btn-error btn-sm hover:bg-error hover:text-primary-content transition-colors ml-2"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
