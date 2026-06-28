import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

const Tasks = () => {

    const [tasks, setTasks] = useState([]);
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {

        fetchTasks();

    }, []);

    const fetchTasks = async () => {

        try {

            const query =
                `?status=${status}&priority=${priority}&search=${search}`;

            const res =
                await API.get(`/tasks${query}`);

            setTasks(res.data.tasks);

        } catch (error) {

            console.log(error);

        }

    };

    const deleteTask = async (id) => {

        try {

            await API.delete(`/tasks/${id}`);

            fetchTasks();

        } catch (error) {

            console.log(error);

        }

    };

    const updateStatus = async (
        id,
        status
    ) => {

        try {

            await API.put(
                `/tasks/${id}`,
                { status }
            );

            fetchTasks();

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="min-h-screen bg-gray-100 p-6">

            <div className="max-w-7xl mx-auto">

                <h1 className="text-4xl font-bold mb-6">
                    My Tasks
                </h1>

                <div className="bg-white p-4 rounded-xl shadow mb-6">

                    <div className="flex flex-col md:flex-row gap-4">

                        <input
                            type="text"
                            placeholder="Search Task..."
                            value={search}
                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }
                            className="border p-3 rounded-lg flex-1"
                        />

                        <select
                            value={status}
                            onChange={(e) =>
                                setStatus(
                                    e.target.value
                                )
                            }
                            className="border p-3 rounded-lg"
                        >

                            <option value="">
                                All Status
                            </option>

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

                        <select
                            value={priority}
                            onChange={(e) =>
                                setPriority(
                                    e.target.value
                                )
                            }
                            className="border p-3 rounded-lg"
                        >

                            <option value="">
                                All Priority
                            </option>

                            <option value="Low">
                                Low
                            </option>

                            <option value="Medium">
                                Medium
                            </option>

                            <option value="High">
                                High
                            </option>

                        </select>

                        <button
                            onClick={fetchTasks}
                            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
                        >
                            Search
                        </button>

                    </div>

                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {

                        tasks.length === 0 ?

                            <h2>
                                No Tasks Found
                            </h2>

                            :

                            tasks.map((task) => (

                                <div
                                    key={task._id}
                                    className="bg-white rounded-xl shadow-lg p-5"
                                >

                                    <h2 className="text-xl font-bold mb-2">
                                        {task.title}
                                    </h2>

                                    <p className="text-gray-600 mb-3">
                                        {task.description}
                                    </p>

                                    <p>
                                        <strong>
                                            Priority:
                                        </strong>{" "}
                                        {task.priority}
                                    </p>

                                    <p>
                                        <strong>
                                            Status:
                                        </strong>{" "}
                                        {task.status}
                                    </p>

                                    <p>
                                        <strong>
                                            Category:
                                        </strong>{" "}
                                        {task.category}
                                    </p>

                                    <p className="mb-3">
                                        <strong>
                                            Due:
                                        </strong>{" "}
                                        {
                                            task.dueDate
                                                ?
                                                new Date(
                                                    task.dueDate
                                                ).toLocaleDateString()
                                                :
                                                "N/A"
                                        }
                                    </p>

                                    <select

                                        value={task.status}

                                        onChange={(e) =>
                                            updateStatus(
                                                task._id,
                                                e.target.value
                                            )
                                        }

                                        className="border p-2 rounded-lg w-full mb-4"

                                    >

                                        <option>
                                            Pending
                                        </option>

                                        <option>
                                            In Progress
                                        </option>

                                        <option>
                                            Completed
                                        </option>

                                    </select>

                                    <div className="flex gap-3">

                                        <Link
                                            to={`/edit-task/${task._id}`}
                                            className="bg-green-600 text-white px-4 py-2 rounded-lg"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            onClick={() =>
                                                deleteTask(
                                                    task._id
                                                )
                                            }
                                            className="bg-red-600 text-white px-4 py-2 rounded-lg"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            ))

                    }

                </div>

            </div>

        </div>

    );

};

export default Tasks;