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
 
 
export default{
    async getPosts(){
        try{
            const response = await axios.get('/base_url/posts')
            return response.data
        } catch(error) {
            throw error
        }
    },
    async getPostsWithAuthor(){
        try{
            const response = await axios.get(`/base_url/posts?_expand=author`)
            return response.data
        }catch(error){
            throw error
        }
    }
}