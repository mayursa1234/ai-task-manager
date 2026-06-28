import { useState } from "react";
import API from "../services/api";

const AIPlanner = () => {

    const [task, setTask] = useState("");
    const [result, setResult] = useState("");

    const handleBreakdown = async () => {

        try {

            const res = await API.post(
                "/ai/breakdown",
                { task }
            );

            setResult(
                res.data.response
            );

        } catch (error) {

            console.log(error);

            alert(
                "Failed to Generate Breakdown"
            );

        }

    };

    return (

        <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">

            <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-3xl">

                <h1 className="text-3xl font-bold text-center mb-6">
                    AI Task Breakdown 🤖
                </h1>

                <input
                    type="text"
                    placeholder="Example: Build MERN Stack Project"
                    value={task}
                    onChange={(e) =>
                        setTask(
                            e.target.value
                        )
                    }
                    className="w-full border p-3 rounded-lg mb-4"
                />

                <button
                    onClick={handleBreakdown}
                    className="w-full bg-indigo-600 text-white p-3 rounded-lg font-semibold hover:bg-indigo-700"
                >
                    Generate Breakdown
                </button>

                {

                    result && (

                        <div className="mt-6 bg-gray-50 border rounded-xl p-4">

                            <h2 className="text-xl font-bold mb-3">
                                AI Generated Steps
                            </h2>

                            <pre className="whitespace-pre-wrap">
                                {result}
                            </pre>

                        </div>

                    )

                }

            </div>

        </div>

    );

};

export default AIPlanner;