import { useState } from "react";
import Api from "../Api/axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email:"",
        password:""
    });
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await Api.post("/login",formData);
            console.log(response);
            localStorage.setItem("token",response.data.access_token);
            toast.success("Login successful");
            navigate("/dashboard");
        }
        catch (error) {
            console.log(error.response.data.detail);
            const empty_field=error.response.data.detail[0].msg
            if (empty_field){
                toast.error(empty_field)
            }
            else{
                toast.error(error.response?.data?.detail || "Login failed"); }
        }
    };
    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-4">
                    <div className="card p-4 shadow">
                        <h2 className="text-center mb-4">
                            Login
                        </h2>
                        <form onSubmit={handleSubmit}>
                            <input
                                type="text"
                                name="username"
                                placeholder="username"
                                className="form-control mb-3"
                                onChange={handleChange}
                            />
                            <input
                                type="password"
                                name="password"
                                placeholder="Password"
                                className="form-control mb-3"
                                onChange={handleChange}
                            />
                            <button className="btn btn-dark w-100">
                                Login
                            </button>
                        </form>
                        <p className="mt-3 text-center">
                            Don't have an account?
                            <Link to="/register">
                                Register
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Login;