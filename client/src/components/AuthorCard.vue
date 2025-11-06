<script setup lang="ts">
import type AuthorType from "@/types/Author";
import { computed, ref } from "vue";
import Modal from "./Modal.vue";
import EditAuthorForm from "./forms/EditAuthorForm.vue";
import authorsService from "@/services/authorsService";
import { useNotificationStore } from "@/store/NotificationStore";
import { useAuthStore } from "@/store/AuthStore";
import DeleteAuthorForm from "./forms/DeleteAuthorForm.vue";

const notificationStore = useNotificationStore();
const authStore = useAuthStore();

const props = defineProps<{
  author: AuthorType;
}>();
const emit = defineEmits<{
  (e: "updatedAuthor", id: number): void;
}>();
const activeModal = ref<"edit" | "delete" | null>(null);

const authorField = computed(() => {
  return props.author.created_at >= props.author.updated_at
    ? "Created: " + new Date(props.author.created_at).toLocaleDateString()
    : "Updated: " + new Date(props.author.updated_at).toLocaleDateString();
});

const openEditModal = () => (activeModal.value = "edit");
const openDeleteModal = () => (activeModal.value = "delete");
const closeModal = () => (activeModal.value = null);

const handleEdit = async (values: { name: string; surname: string; id: number }) => {
  if (props.author.name != values.name || props.author.surname != values.surname) {
    try {
      const trimmedName = values.name.replace(/\s+/g, " ").trim();
      const trimmedSurname = values.surname.replace(/\s+/g, " ").trim();
      const response = await authorsService.editAuthor(trimmedName, trimmedSurname, values.id);
      console.log(response.data);
      notificationStore.addSuccessNotification("Successfully updated author");
      closeModal();
      emit("updatedAuthor", values.id);
    } catch (error: any) {
      emit("updatedAuthor", values.id);
      notificationStore.addErrorNotification(error);
    }
  } else {
    notificationStore.addErrorNotification("Nothing to update");
    closeModal();
  }
};

const removeAuthor = async (id: number) => {
  try {
    if(!localStorage.getItem("token")){
      notificationStore.addErrorNotification("Unauthorized")
      closeModal()
      return
    }
    const response = await authorsService.deleteAuthor(id);
    closeModal();
    notificationStore.addSuccessNotification("Successfully deleted author");
    emit("updatedAuthor", id);
  } catch (error: any) {
    closeModal();
    notificationStore.addErrorNotification(error);
    emit("updatedAuthor", id);
  }
};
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
              <span v-else> Updated: {{ new Date(author.updated_at).toLocaleDateString() }} </span>
            </div>
          </div>
          <div class="flex justify-between">
            <button
              class="btn btn-outline btn-primary btn-sm hover:bg-primary hover:text-primary-content transition-colors mr-2"
              @click="openEditModal"
              v-if="authStore.token"
            >
              Edit
            </button>
            <button
              class="btn btn-outline btn-error btn-sm hover:bg-error hover:text-primary-content transition-colors ml-2"
              @click="openDeleteModal"
              v-if="authStore.token"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
    <Modal :modalState="!!activeModal" @closeModal="closeModal">
      <template v-if="activeModal === 'edit'">
        <EditAuthorForm @openModal="closeModal" :author="author" :onSubmit="handleEdit" />
      </template>
      <template v-else-if="activeModal === 'delete'">
        <DeleteAuthorForm
          @openModal="closeModal"
          :author="author"
          :onSubmit="removeAuthor"
          :closeModal="closeModal"
        />
      </template>
    </Modal>
  </div>
</template>
