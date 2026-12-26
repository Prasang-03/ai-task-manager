import axios from "axios";
import { toast } from "react-toastify";
const Api=axios.create(
    {baseURL:"http://127.0.0.1:8000"}
);
Api.interceptors.request.use((req)=>{
    const token=localStorage.getItem("token")
    if (token){
        req.headers.Authorization=`Bearer ${token}`;
    }
    return req
});

Api.interceptors.response.use(
    (response)=> {return response},
    (error)=>{

        if(error.response?.status===401){
            localStorage.removeItem("token")
        }
        return Promise.reject(error);
    }
);

export default Api