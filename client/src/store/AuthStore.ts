import { defineStore } from "pinia";
import type UserType from "@/types/User";
import { ref } from "vue";
import userService from "@/services/userService";
import { useRouter } from "vue-router";
import { useNotificationStore } from "./NotificationStore";
export const useAuthStore = defineStore("auth", () => {
  const user = ref<UserType | null>(null);
  const token = ref<string | null>(localStorage.getItem("token"));
  const router = useRouter();
  const notificationStore = useNotificationStore();
  async function login(email: string, password: string) {
    try {
      if (token.value) {
        router.push({ name: "posts" });
        return;
      }

      const response = await userService.loginUser(email, password);
      localStorage.setItem("userId", response.user.id)
      token.value = response.accessToken;
      localStorage.setItem("token", token.value!);
      router.push({ name: "posts" });
    } catch (error) {
      notificationStore.addErrorNotification(String(error));
    }
  }

  function logout() {
    if (!token.value) return;

    localStorage.removeItem("token");
    token.value = null;
  }

  function isLoggedIn(){
    if(token.value) return true
    else return false
  }

  return {
    login,
    token,
    logout,
    isLoggedIn
  };
});
