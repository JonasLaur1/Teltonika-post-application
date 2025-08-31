import type User from "@/types/Post";
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "/base_url",
  timeout: 2000,
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    let code;
    let message;

    if (error.response) {
      code = error.response.status;
      if (code === 404) message = "Not found";
      else if (code === 400) message = "Invalid credentials";
      else if (code === 401) message = "Unauthorized";
      else if (code >= 500) message = "Server error";
    } else {
      message = "Unexpected error occurred";
    }
    return Promise.reject(message);
  }
);

export default {
  async loginUser(email: string, password: string) {
    try {
      const URL = `/login`;
      const response = await axiosInstance.post(URL, {
        email,
        password,
      });
      return response.data;
    } catch(error) {
        throw error
    }
  },
};
