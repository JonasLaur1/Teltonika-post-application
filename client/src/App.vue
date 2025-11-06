<script setup lang="ts">
import { onMounted } from "vue";
import Navbar from "./components/Navbar.vue";
import Notification from "./components/Notification.vue";

</script>

<template>
  <Navbar />
  <router-view />
  <Notification />
</template>

<style scoped></style>
