import { defineStore } from "pinia";
import type NotificationType from "@/types/NotificationType";
import { ref, readonly } from "vue";

export const useNotificationStore = defineStore('notifications',() => {
    const notifications = ref<NotificationType[]>([])
    const notificationTime = 3000
    let timer: number | null=null

    function addNotification (notification: NotificationType){
        const exists = notifications.value.some((n) => n.type === notification.type && n.message === notification.message)

        // if(exists){
        //     return
        // }

        const newNotification = {...notification, id: Date.now()}

        if(notifications.value.length < 5){
            notifications.value.push(newNotification)
            if(notifications.value.length === 1){
                scheduledRemoval()
            }
        }
        else{
            setTimeout(() => 
                addNotification(newNotification)
            , 1000)
        }
    }

    function scheduledRemoval(){
        if(timer){
            clearTimeout(timer)
            timer = null
        }

        if(notifications.value.length === 0) return

        timer = window.setTimeout(() =>
        {
            notifications.value.shift()
            scheduledRemoval()
        }, notificationTime)
    }

    function removeNotification (id: number = 0){
        const index = notifications.value.findIndex((n) => n.id === id)
        if(index !== -1){
            notifications.value.splice(index,1)
        }

    }


    function addSuccessNotification(message: string){
        addNotification({type: 'success', message: message})
    }
        function addErrorNotification(message: string){
        addNotification({type: 'error', message: message})
    }

    return{
        notifications: readonly(notifications),
        addSuccessNotification, 
        addErrorNotification,
        removeNotification
    }
        
})