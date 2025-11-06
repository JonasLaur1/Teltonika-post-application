import type postType from "@/types/Post";
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "/base_url",
  timeout: 3000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token")
    if(token){
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error);
  }
)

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
  async getPostById(id: number) {
    try {
      const URL = `/posts/${id}?_expand=author`;
      const response = await axiosInstance.get(URL);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  async getPosts(
    itemsPerPage: number,
    currentPage: number,
    searchValue: string
  ): Promise<[postType[], number, number]> {
    try {
      const URL = `/posts?_expand=author&_page=${currentPage}&_limit=${itemsPerPage}${
        searchValue ? `&q=${searchValue}` : ""
      }`;
      const response = await axiosInstance.get(URL);
      const total = response.headers["x-total-count"];
      const data = response.data;
      let maxPage: number = 0;
      maxPage = Math.ceil(total / itemsPerPage);
      return [data, total, maxPage];
    } catch (error) {
      throw error;
    }
  },

  async createPost(postTitle: string, postAuthor: number, postContent: string) {
    try {
      const URL = `/posts`;
      const response = await axiosInstance.post(URL, {
        title: postTitle,
        body: postContent,
        authorId: postAuthor,
        userId: localStorage.getItem("userId"),
        created_at: new Date(),
        updated_at: new Date(),
      });
      return response;
    } catch (error) {
      throw error;
    }
  },

  async editPost(title: string, content: string, id: number){
    try{
      const URL = `/posts/${id}`
      const response = await axiosInstance.patch(URL, {
        title: title,
        body: content,
        updated_at: new Date()
      })
      return response
    }catch(error){
      throw error
    }
  },

  async deletePost(id: number){
    try{
      const URL = `/posts/${id}`
      const response = await axiosInstance.delete(URL)
      return response
    }catch(error){
      throw error
    }
  }
};
