import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

const EditTask = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "",
        status: "Pending",
        dueDate: ""
    });

    useEffect(() => {
        fetchTask();
    }, []);

    const fetchTask = async () => {

        try {

            const res = await API.get(`/tasks/${id}`);

            const task = res.data;

            setFormData({
                title: task.title || "",
                description: task.description || "",
                category: task.category || "",
                status: task.status || "Pending",
                dueDate: task.dueDate
                    ? task.dueDate.split("T")[0]
                    : ""
            });

        }

        catch (error) {

            console.log(error);

        }

    };

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await API.put(

                `/tasks/${id}`,

                formData

            );

            alert("Task Updated Successfully");

            navigate("/tasks");

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">

            <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-xl">

                <h1 className="text-3xl font-bold mb-6 text-center">

                    Edit Task

                </h1>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="title"
                        placeholder="Title"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg mb-4"
                    />

                    <textarea
                        rows="4"
                        name="description"
                        placeholder="Description"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg mb-4"
                    />

                    <input
                        type="text"
                        name="category"
                        placeholder="Category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg mb-4"
                    />

                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg mb-4"
                    >

                        <option value="Pending">
                            Pending
                        </option>

                        <option value="In Progress">
                            In Progress
                        </option>

                        <option value="Completed">
                            Completed
                        </option>

                    </select>

                    <input
                        type="date"
                        name="dueDate"
                        value={formData.dueDate}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg mb-6"
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                    >

                        Update Task

                    </button>

                </form>

            </div>

        </div>

    );

};

export default EditTask;