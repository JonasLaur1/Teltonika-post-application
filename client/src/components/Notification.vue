<script setup lang="ts">
import { useNotificationStore } from '@/store/NotificationStore';

const notificationStore = useNotificationStore()
const notifications = notificationStore.notifications

</script>

<template>
  <div class="fixed top-5 right-5 flex flex-col gap-2 z-999999">
    <div
      role="alert"
      v-for="notification in notifications"
      :key="notification.id"
      :class="[
        'alert shadow-lg w-80 rounded-lg transition-all duration-300 flex justify-between items-center',
        notification.type === 'success' ? 'alert-success' : 'alert-error']">
      <span>{{ notification.message }}</span>
      <button class="btn btn-circle btn-sm" @click="notificationStore.removeNotification(notification.id!)">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-5 h-5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  </div>
</template>

<style scoped>
.alert {
  opacity: 0;
  transform: translateY(-10px);
  animation: fadeIn 0.3s forwards;
}

@keyframes fadeIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
