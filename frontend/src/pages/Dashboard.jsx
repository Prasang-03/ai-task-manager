import { useEffect, useState } from "react";
import Api from "../Api/axios";
import TaskForm from "../Components/Taskform";
import AITaskGenerator from "../Components/AISuggestions";
import Navbar from "../Components/Navbar";
import { toast } from "react-toastify";

function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const[updateTodo,setUpdateTodo]=useState(null)

    const fetchTasks = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await Api.get(
                "/todos/tasks",
                // {
                //     // headers: {
                //     //     Authorization: `Bearer ${token}`
                //     // }
                // }
            );
            console.log(response.data);
            
            setTasks(response.data);

        } catch (error) {

            console.log(error);

            toast.error("Failed to fetch tasks");
        }
    };
    
    const deleteTask =async(taskId)=>{
         try{
            const token =localStorage.getItem("token");
            await Api.delete(`/todos/delete/${taskId}`,
            // {headers:{
            //     Authorization:`Bearer ${token}`
            // }}
        );
        toast.success("Task deleted");
        fetchTasks();
    }catch(error){
        toast.error(error.response?.data?.detail || "failed to delete task");
    }}

    const updateTask=async()=>{
        try{
            const token=localStorage.getItem("token")
            const updatedData= {
                title: updateTodo.title,
                description: updateTodo.description}
            await Api.put(`/todos/update/${updateTodo.id}`,updatedData,
                            // {
                            //     headers:{Authorization:`Bearer ${token}`}}
                             );
            toast.success("Task updated");
            setUpdateTodo(null);
            fetchTasks();
        }
        catch(error){
            console.log(error);
            
            toast.error(
                error.response?.data?.detail ||
                "Failed to update task"
            );
        }
    }

    useEffect(() => {

        fetchTasks();

    }, []);


    return (<>
        <Navbar/>
        <div className="container mt-5">
            <div className="d-flex justify-content-between align-items-center mb-4">

                    <h2>
                        My Tasks
                    </h2>

                   

                    </div>
            <TaskForm fetchTasks={fetchTasks} />
            <AITaskGenerator />

            {
            updateTodo && (

                <div className="card p-4 shadow mb-4">

                    <h4 className="mb-3">
                        Edit Task
                    </h4>

                    <input
                        type="text"
                        className="form-control mb-3"
                        value={updateTodo.title}
                        onChange={(e) =>
                            setUpdateTodo({
                                ...updateTodo,
                                title: e.target.value
                            })
                        }
                    />

                    <textarea
                        className="form-control mb-3"
                        rows="3"
                        value={updateTodo.description}
                        onChange={(e) =>
                            setUpdateTodo({
                                ...updateTodo,
                                description: e.target.value
                            })
                        }
                    />

                    <div>

                        <button
                            className="btn btn-success me-2"
                            onClick={updateTask}
                        >
                            Save
                        </button>

                        <button
                            className="btn btn-secondary"
                            onClick={() =>
                                setUpdateTodo(null)
                            }
                        >
                            Cancel
                        </button>

                    </div>

                </div>
            )
        }

            {
                tasks.length === 0
                ?
                (
                    <p>No tasks available</p>
                )
                :
                (
                    
                    <ul className="list-group">

                        {
                            tasks.map((task) => (

                                <li
                                key={task.id}
                                className="list-group-item d-flex justify-content-between align-items-center">
                            
                                <div>
                            
                                    <h5>{task.title}</h5>
                            
                                    <p>{task.description}</p>
                            
                                </div>
                                
                                <button 
                                    className="btn btn-primary btn-sm me-2"
                                    onClick={()=>setUpdateTodo(task)}>
                                        Edit
                                    </button>
                            
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => deleteTask(task.id)}>
                                    Delete
                                </button>
                            
                            </li>
                            ))
                        }

                    </ul>
                )
            }

        </div>

        </>
    );
}

export default Dashboard;