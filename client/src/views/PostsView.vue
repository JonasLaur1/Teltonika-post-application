<script setup lang="ts">
import { useNotificationStore } from "@/store/NotificationStore";
import postsService from "@/services/postsService";
import type postType from "@/types/Post";
import PostsList from "@/components/PostsList.vue";
import { onMounted, ref, watch } from "vue";
import Pagination from "@/components/Pagination.vue";
import SearchBar from "@/components/SearchBar.vue";
import debounce from "debounce";
import Modal from "@/components/Modal.vue";
import { useAuthStore } from "@/store/AuthStore";
import CreatePostForm from "@/components/forms/CreatePostForm.vue";

const authStore = useAuthStore();
const notificationStore = useNotificationStore();
const posts = ref<postType[]>([]);
const currentPage = ref(1);
const itemCount = ref(0);
const itemsPerPage: number = 5;
const searchInput = ref("");
const modalState = ref(false);

const debouncedFetchPosts = debounce(fetchPosts, 300);

async function fetchPosts() {
  try {
    const [data, total, maxPage] = await postsService.getPosts(
      itemsPerPage,
      currentPage.value,
      searchInput.value
    );
    posts.value = data;
    const currentMaxPage = Math.ceil(itemCount.value / itemsPerPage);
    if (itemCount.value !== total) {
      itemCount.value = total;
      if (currentMaxPage > maxPage) {
        currentPage.value = maxPage;
      }
    }
  } catch (error) {
    notificationStore.addErrorNotification(String(error));
    posts.value = [];
  }
}

async function createPost(values: { postTitle: string; postAuthor: number; postContent: string }) {
  try {
    if (authStore.token) {
      const trimmedTitle = values.postTitle.replace(/\s+/g, " ").trim();
      const trimmedContent= values.postContent.replace(/\s+/g, " ").trim();

      const response = await postsService.createPost(
        trimmedTitle,
        values.postAuthor,
        trimmedContent
      );
      if(response.status != 201){
        notificationStore.addErrorNotification("Failed to create a new post");
      }
      notificationStore.addSuccessNotification("New post has been created")
      openModal();
      fetchPosts();
    }
  } catch (error) {
    notificationStore.addErrorNotification(String(error));
  }
}

const updatePosts = () =>{
  try{
    fetchPosts()
  }catch(error){
    notificationStore.addErrorNotification(String(error))
  }
}

const openModal = () => {
  modalState.value = !modalState.value;
};

onMounted(() => {
  fetchPosts();
});
watch(currentPage, async () => {
  fetchPosts();
});
watch(searchInput, async () => {
  debouncedFetchPosts();
});
</script>

<template>
  <div class="min-h-screen dark:bg-gray-900 dark:text-white p-6">
    <Modal :modalState="modalState" @closeModal="modalState = false">
      <CreatePostForm :createPost="createPost" />
    </Modal>
    <div class="max-w-2xl mx-auto">
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-3xl font-bold">Posts</h1>
        <SearchBar @searchingValue="searchInput = $event" />
        <button
          class="btn btn-primary btn-md hover:bg-primary-focus transition-colors"
          :disabled="modalState"
          @click="openModal"
          v-if="authStore.token"
        >
          Add New Post
        </button>
      </div>
      <PostsList :posts="posts" v-if="posts.length > 0" @updatedPost="updatePosts"/>
      <p v-else class="text-center text-lg font-medium text-gray-400 py-10">No posts found</p>
      <Pagination
        v-if="posts.length > 0"
        :itemCount="itemCount"
        @currentPage="currentPage = $event"
        :currentPage="currentPage"
      />
    </div>
  </div>
</template>

<style></style>
