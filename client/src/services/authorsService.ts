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
 async getAuthors(currentPage: number, itemsPerPage: number, searchValue: string){
    try{
        const URL = `/authors?_page=${currentPage}&_limit=${itemsPerPage}${searchValue ? `&q=${searchValue}` : ''}`
        const response = await axiosInstance.get(URL)
        const total = response.headers['x-total-count']
        const data = response.data
        let maxPage : number = 0
        maxPage = Math.ceil(total / itemsPerPage)
        return [data, total, maxPage]
    } catch (error){
        throw error;
    }
},

async getAuthorById(id: number){
    try{
        const URL = `/base_url/authors/${id}`
        const response = await axios.get(URL)
        return response.data
    }catch(error){
        throw error
    }
}

}