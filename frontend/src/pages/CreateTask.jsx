import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const CreateTask = () => {

    const navigate = useNavigate();

    const [formData, setFormData] =
        useState({
            title: "",
            description: "",
            category: "",
            dueDate: ""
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

            await API.post(
                "/tasks",
                formData
            );

            alert("Task Created Successfully ✅");

            navigate("/tasks");

        } catch (error) {

            console.log(error);

            alert("Failed to Create Task");

        }

    };

    return (

        <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">

            <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-2xl">

                <h1 className="text-3xl font-bold mb-6 text-center">
                    Create New Task
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

                    <input
                        type="text"
                        name="title"
                        placeholder="Task Title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        className="w-full border p-3 rounded-lg"
                    />

                    <textarea
                        name="description"
                        placeholder="Task Description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="4"
                        className="w-full border p-3 rounded-lg"
                    />

                    <input
                        type="text"
                        name="category"
                        placeholder="Category (Study, Work, Personal)"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg"
                    />

                    <input
                        type="date"
                        name="dueDate"
                        value={formData.dueDate}
                        onChange={handleChange}
                        required
                        className="w-full border p-3 rounded-lg"
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700"
                    >
                        Create Task
                    </button>

                </form>

            </div>

        </div>

    );

};

export default CreateTask;