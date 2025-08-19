<script setup lang="ts">
import Notification from '@/components/Notification.vue';
import { useNotificationStore } from '@/store/NotificationStore';

const notificationStore = useNotificationStore()
function createNotification(){
    notificationStore.addSuccessNotification('Working')
}
</script>

<template>
<h1>Posts</h1>
<button @click="createNotification" class="btn btn-primary">test notification</button>
</template>

<style>
</style>