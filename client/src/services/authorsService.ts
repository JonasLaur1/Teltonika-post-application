import axios from 'axios'

export default{
 async getAuthors(){
    try{
        const response = await axios.get("/base_url" + "/authors")
        return response.data
    } catch (error){
        throw error;
    }
}
}