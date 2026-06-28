import { useState } from "react";
import API from "../services/api";

const DailyPlanner = () => {

    const [tasks, setTasks] = useState("");
    const [hours, setHours] = useState("");
    const [plan, setPlan] = useState("");

    const generatePlan = async () => {

        try {

            const res = await API.post(
                "/ai/daily-plan",
                {
                    tasks: tasks
                        .split(",")
                        .map(item => item.trim()),
                    availableHours: hours
                }
            );

            setPlan(res.data.plan);

        } catch (error) {

            console.log(error);

            alert("Failed to Generate Plan");

        }

    };

    return (

        <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">

            <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-3xl">

                <h1 className="text-3xl font-bold text-center mb-6">
                    AI Daily Planner 🤖
                </h1>

                <textarea
                    rows="5"
                    placeholder="Enter tasks separated by commas (Study DSA, Build MERN Project, Revise Aptitude)"
                    value={tasks}
                    onChange={(e) =>
                        setTasks(e.target.value)
                    }
                    className="w-full border p-3 rounded-lg mb-4"
                />

                <input
                    type="number"
                    placeholder="Available Hours"
                    value={hours}
                    onChange={(e) =>
                        setHours(e.target.value)
                    }
                    className="w-full border p-3 rounded-lg mb-4"
                />

                <button
                    onClick={generatePlan}
                    className="w-full bg-purple-600 text-white p-3 rounded-lg font-semibold hover:bg-purple-700"
                >
                    Generate AI Plan
                </button>

                {

                    plan && (

                        <div className="mt-6 bg-gray-50 border rounded-xl p-4">

                            <h2 className="text-xl font-bold mb-3">
                                Generated Plan
                            </h2>

                            <pre className="whitespace-pre-wrap">
                                {plan}
                            </pre>

                        </div>

                    )

                }

            </div>

        </div>

    );

};

export default DailyPlanner;