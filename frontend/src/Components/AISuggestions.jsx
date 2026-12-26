import { useState } from "react";
import { toast } from "react-toastify";
import Api from "../Api/axios";


function AITaskGenerator() {

    const [goal, setGoal] = useState("");

    const [tasks, setTasks] = useState("");

    const [loading, setLoading] = useState(false);


    const generateTasks = async () => {

        if (!goal.trim()) {

            toast.warning("Please enter a goal");

            return;
        }

        try {

            setLoading(true);
            const token=localStorage.getItem("token")
            const response = await Api.post(
                "/todos/ai",
                {  
                    goal: goal,
                },
                // { headers:{Authorization: `Bearer ${token}`} }
            );
            
            
            setTasks(response.data.tasks);

        } catch (error) {

            toast.error("AI generation failed");

        } finally {

            setLoading(false);
        }
    };


    return (

        <div className="card p-4 shadow mb-4">

            <h4 className="mb-3">
                AI Task Generator
            </h4>

            <input
                type="text"
                placeholder="Enter your goal..."
                className="form-control mb-3"
                value={goal}
                onChange={(e) =>
                    setGoal(e.target.value)
                }
            />

            <button
                className="btn btn-dark mb-3"
                onClick={generateTasks}
            >
                {
                    loading
                    ?
                    "Generating..."
                    :
                    "Generate Tasks"
                }
            </button>

            {
                tasks && (

                    <div className="alert alert-light">

                        <pre>
                            {tasks}
                        </pre>

                    </div>
                )
            }

        </div>
    );
}

export default AITaskGenerator;