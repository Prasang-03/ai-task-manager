import { useState } from "react";
import { toast } from "react-toastify";
import Api from "../Api/axios";


function TaskForm({ fetchTasks }) {

    const [formData, setFormData] = useState({
        title: "",
        description: ""
    });


    const HandleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };


    const HandleSubmit = async (e) => {

        e.preventDefault();

        if(!formData.title.trim() || !formData.description.trim()){
            toast.warning(" title and description can not be empty")
            return;
        }

        try {

            const token = localStorage.getItem("token");

            await Api.post(
                "/todos/add",
                formData,
                // {
                //     headers: {
                //         Authorization: `Bearer ${token}`
                //     }
                // }
            );

            // alert("Task created");
            toast.success("Task Created")

            setFormData({
                title: "",
                description: ""
            });

            fetchTasks();

        } catch (error) {

            toast.error(
                error.response?.data?.detail ||
                "Failed to create task"
            );
        }
    };


    return (

        <div className="card p-4 shadow mb-4">

            <h4 className="mb-3">
                Create Task
            </h4>

            <form onSubmit={HandleSubmit}>

                <input
                    type="text"
                    name="title"
                    placeholder="Task title"
                    className="form-control mb-3"
                    value={formData.title}
                    onChange={HandleChange}
                />

                <textarea
                    name="description"
                    placeholder="Task description"
                    className="form-control mb-3"
                    rows="3"
                    value={formData.description}
                    onChange={HandleChange}
                />

                <button
                    type="submit"
                    className="btn btn-dark"
                >
                    Add Task
                </button>

            </form>

        </div>
    );
}

export default TaskForm;