<script setup lang="ts">
import authorsService from "@/services/authorsService";
import { computed, onMounted, ref, watch } from "vue";
import { useNotificationStore } from "@/store/NotificationStore";
import { useAuthStore } from "@/store/AuthStore";
import type AuthorType from "@/types/Author";
import AuthorsList from "@/components/AuthorsList.vue";
import Pagination from "@/components/Pagination.vue";
import SearchBar from "@/components/SearchBar.vue";
import debounce from "debounce";
import Modal from "@/components/Modal.vue";
import CreateAuthorForm from "@/components/forms/CreateAuthorForm.vue";

const notificationStore = useNotificationStore();
const authStore = useAuthStore();
const authors = ref<AuthorType[]>([]);
const currentPage = ref(1);
const itemsPerPage: number = 5;
const itemCount = ref(0);
const searchValue = ref("");
const modalState = ref(false);

async function fetchAuthors() {
  try {
    const [data, total, maxPage] = await authorsService.getAuthors(
      currentPage.value,
      itemsPerPage,
      searchValue.value
    );
    authors.value = data;
    const currentMaxPage = Math.ceil(itemCount.value) / itemsPerPage;
    if (itemCount.value !== total) {
      itemCount.value = total;
      if (currentMaxPage > maxPage) {
        currentPage.value = maxPage;
      }
    }
  } catch (error) {
    notificationStore.addErrorNotification(String(error));
  }
}
const debouncedFetchAuthots = debounce(fetchAuthors, 300);

const onSubmit = async (values: any) => {
  try {
    if (localStorage.getItem("token") && localStorage.getItem("token") === authStore.token) {
      console.log("Form values:", values);
      const trimmedName = values.newName.replace(/\s+/g, " ").trim();
      const trimmedSurname = values.newSurname.replace(/\s+/g, " ").trim();
      const response = await authorsService.createAuthor(trimmedName,trimmedSurname);
      if (response.status !== 201) {
        notificationStore.addErrorNotification("Failed to create a new author");
        return;
      }
      notificationStore.addSuccessNotification("Successfully created a new author");
      fetchAuthors()
      showModal();
    } else {
      notificationStore.addErrorNotification("Unauthorized");
      showModal();
    }
  } catch (error) {
    notificationStore.addErrorNotification(String(error));
    showModal();
  }
};

const handleUpdate = (id: number) => {
  try {
    if(id > 0){
      fetchAuthors();
    }
  } catch (error) {
    notificationStore.addErrorNotification(String(error));
  }
};

const showModal = () => {
  modalState.value = !modalState.value;
};
onMounted(() => {
  fetchAuthors();
});
watch(searchValue, async () => debouncedFetchAuthots());

watch(currentPage, async () => fetchAuthors());
</script>

<template>
  <div class="min-h-screen dark:bg-gray-900 text-gray-900 dark:text-white p-6 transition-colors">
    <div class="max-w-2xl mx-auto">
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-3xl font-bold">Authors</h1>
        <SearchBar @searchingValue="searchValue = $event" />
        <button
          class="btn btn-primary btn-md hover:bg-primary-focus transition-colors"
          @click="showModal"
          :disabled="modalState"
          v-if="authStore.token"
        >
          Add New Author
        </button>
      </div>
      <AuthorsList :authors="authors" v-if="authors.length > 0" @updatedAuthor="handleUpdate"/>
      <p v-else class="text-center text-lg font-medium text-gray-400 py-10">No authors found</p>
      <Pagination
        v-if="authors.length > 0"
        :itemCount="itemCount"
        @currentPage="currentPage = $event"
        :currentPage="currentPage"
      />
    </div>
    <Modal :modalState="modalState" @closeModal="showModal">
      <CreateAuthorForm :onSubmit="onSubmit" />
    </Modal>
  </div>
</template>

<style></style>
