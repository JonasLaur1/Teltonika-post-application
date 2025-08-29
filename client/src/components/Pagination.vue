<script setup lang="ts">
import { ref, computed, watch } from 'vue';

const props = defineProps<{
    itemCount: number | string
    currentPage: number
}>()

const itemsPerPage:number = 5
const totalPages = computed(() => Math.ceil(Number(props.itemCount) / itemsPerPage))
console.log(totalPages.value)
const currentPage = ref(props.currentPage || 1)

const emit = defineEmits<{
    (e: 'currentPage', page: number): void
}>()


const goToPreviousPage =  () => {
    if(currentPage.value > 1){
        currentPage.value--
        emit("currentPage", currentPage.value)
    }
}

const goToNextPage = () => {
    if(currentPage.value < totalPages.value){
        currentPage.value++
        emit("currentPage", currentPage.value)
    }
}

const changePage = (page: number | string) => {
    const pageNumber = Number(page) 
    currentPage.value = pageNumber
    emit("currentPage", pageNumber)
}

const visiblePages = computed(() => {
    const pages = []
    const total = totalPages.value
    const current = currentPage.value
    if (total <= 5){
        for(let i = 1; i <= total; i++){
            pages.push(i)
        }
    }else{  
        pages.push(1)

        let start = Math.max(2, current - 1)
        let end = Math.min(total - 1, current + 1)
        
        if(current <= 3){
            start = 2
            end = 4
        }

        if(current >= total - 2){
            start = total - 3
            end = total - 1
        }

        if (start > 2) {
            pages.push('...')
        }

        for(let i = start; i <= end; i++){
            if(i !== 1 && i !== total){
                pages.push(i)
            }
        }

        if(end < total - 1){
            pages.push('...')
        }

        if(total > 1)
        {
            pages.push(total)
        }
    }

    return pages

})
</script>

<template>
<div class="flex justify-center items-center gap-4">
    <button @click="goToPreviousPage" class="join-item btn btn-outline" :disabled="currentPage===1">Previous</button>
    <div class="join-item flex justify-center items-center gap-1">
        <button v-for="page in visiblePages" @click="changePage(page)" :key="page" :class="['btn btn-sm', page === currentPage ? 'btn-disabled' : 'btn-outline', page === '...' ? 'btn-disabled' : 'btn-outline']">{{ page }}</button>
    </div>
    <button @click="goToNextPage" class="join-item btn btn-outline" :disabled="currentPage===totalPages">Next</button>
</div>
</template>

<style>

</style>