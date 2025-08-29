import type postType from '@/types/Post';
import axios from 'axios'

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
            if (code === 404) message = "Not found" ;
            else if (code === 400) message = "Invalid credentials";
            else if (code === 401) message = "Unauthorized";
            else if (code >= 500) message = "Server error";
        } else {
            message = "Unexpected error occurred";
        }
        return Promise.reject(message);
    }
);
 
 
export default{
    async getPostById(id: number){
        try{
            const URL = `/posts/${id}?_expand=author`
            const response = await axiosInstance.get(URL)
            return response.data
        }catch(error){
            throw error
        }
    },
        async getPosts(itemsPerPage: number, currentPage: number, searchValue :string) : Promise<[postType[], number, number]>{
        try{
            const URL = `/posts?_expand=author&_page=${currentPage}&_limit=${itemsPerPage}${searchValue ? `&q=${searchValue}` : ''}`
            const response = await axiosInstance.get(URL)
            const total = response.headers['x-total-count']
            const data = response.data
            let maxPage : number = 0
            maxPage = Math.ceil(total / itemsPerPage)
            return [data, total, maxPage]
        }catch(error){
            throw error
        }
    }
}