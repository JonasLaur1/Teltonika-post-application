<script setup lang="ts">
import { ref, watch } from "vue";
import { boolean } from "yup";
import { defineEmits } from "vue";

const props = defineProps<{
    modalState: boolean
}>()
const modalState = ref(props.modalState || false);

watch(() => props.modalState, (newValue) => 
modalState.value = newValue)

const emit = defineEmits<{
  (e: 'closeModal', state: boolean) : void
}>()

const closeModal = () => {
  modalState.value = false
  emit("closeModal", false)
}
</script>

<template>
  <dialog v-if="modalState" class="modal modal-open">
    <div class="modal-box">
      <form method="dialog">
        <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" @click="closeModal">✕</button>
      </form>
      <slot></slot>
    </div>
  </dialog>
</template>

<style></style>
