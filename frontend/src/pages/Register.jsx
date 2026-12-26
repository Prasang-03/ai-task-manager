import { useState } from "react"
import { Link,useNavigate } from "react-router-dom"
import Api from "../Api/axios"
import { toast } from "react-toastify";

function Register(){
    const usernameregex=/^[a-zA-Z0-9]+$/
    const navigate=useNavigate();
    const[formData,setFormData]=useState({username:"",email:"",password:""});

    const Handlechange=(e)=>{
        setFormData({...formData,
                  [e.target.name]:e.target.value})
    }
    const HandleSubmit=async(e)=>{

        e.preventDefault()
        if (
            !formData.username.trim() ||
            !formData.email.trim() ||
            !formData.password.trim()
        ) {
            toast.error("Please fill all the fields");
            return;
        }
        if(!usernameregex.test(formData.username)){
            toast.error(
                "Username cannot contain spaces or special characters"
            );
            return;
        }
    
        try{
            await Api.post("/register",formData);
            toast.success("Registered Succesfully");
            navigate("/")
        }
        catch(error){
            toast.error(error.response?.data?.detail|| "registration failed");
        }
    }
    

    return(
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-4">
                    <div className="card p-4 shadow">
                        <h2 className="text-center mb-4">
                            Register
                        </h2>
                        <form onSubmit={HandleSubmit}>
                            <input
                             type="text"
                             name="username"
                             placeholder="username"
                             className="form-control mb-3"
                             onChange={Handlechange}
                            />
                            <input
                             type="email"
                             name="email"
                             placeholder="email"
                             className="form-controll mb-3"
                             onChange={Handlechange}
                            />
                            <input
                             type="password"
                             name="password"
                             placeholder="password"
                             className="form-controll mb-3"
                             onChange={Handlechange}
                            />
                            <button type="submit" className="btn btn-dark w-100">Signup</button>
                        </form>
                          <p className="mt-3 text-center">
                            Already have an account?
                            <Link to="/">Login</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>


    )
}

export default Register