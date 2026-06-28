import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

const Dashboard = () => {

    const user =
        JSON.parse(
            localStorage.getItem("user")
        );

    const [stats, setStats] =
        useState({});

    useEffect(() => {

        fetchStats();

    }, []);

    const fetchStats = async () => {

        try {

            const res =
                await API.get(
                    "/dashboard/stats"
                );

            setStats(res.data);

        } catch (error) {

            console.log(error);

        }

    };

    const chartData = [

        {
            name: "Completed",
            value:
                stats.completedTasks || 0
        },

        {
            name: "Pending",
            value:
                stats.pendingTasks || 0
        }

    ];

    return (

        <div className="min-h-screen bg-gray-100 p-6">

            <div className="max-w-7xl mx-auto">

                <div className="bg-white shadow-md rounded-xl p-6 mb-6">

                    <h1 className="text-3xl font-bold">
                        Welcome {user?.name} 👋
                    </h1>

                    <p className="text-gray-600 mt-2">
                        Manage your tasks smarter with AI.
                    </p>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">

                    <div className="bg-white rounded-xl shadow p-5">

                        <h3 className="text-gray-500">
                            Total Tasks
                        </h3>

                        <p className="text-3xl font-bold">
                            {stats.totalTasks || 0}
                        </p>

                    </div>

                    <div className="bg-white rounded-xl shadow p-5">

                        <h3 className="text-gray-500">
                            Completed
                        </h3>

                        <p className="text-3xl font-bold">
                            {stats.completedTasks || 0}
                        </p>

                    </div>

                    <div className="bg-white rounded-xl shadow p-5">

                        <h3 className="text-gray-500">
                            Pending
                        </h3>

                        <p className="text-3xl font-bold">
                            {stats.pendingTasks || 0}
                        </p>

                    </div>

                    <div className="bg-white rounded-xl shadow p-5">

                        <h3 className="text-gray-500">
                            High Priority
                        </h3>

                        <p className="text-3xl font-bold">
                            {stats.highPriorityTasks || 0}
                        </p>

                    </div>

                    <div className="bg-white rounded-xl shadow p-5">

                        <h3 className="text-gray-500">
                            Completion Rate
                        </h3>

                        <p className="text-3xl font-bold">
                            {stats.completionRate || 0}%
                        </p>

                    </div>

                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">

                    <div className="bg-white rounded-xl shadow p-6">

                        <h2 className="text-xl font-bold mb-4">
                            Task Overview
                        </h2>

                        <ResponsiveContainer
                            width="100%"
                            height={300}
                        >

                            <PieChart>

                                <Pie
                                    data={chartData}
                                    dataKey="value"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={100}
                                    label
                                >

                                    <Cell fill="#22c55e" />

                                    <Cell fill="#ef4444" />

                                </Pie>

                                <Tooltip />

                                <Legend />

                            </PieChart>

                        </ResponsiveContainer>

                    </div>

                    <div className="bg-white rounded-xl shadow p-6">

                        <h2 className="text-xl font-bold mb-6">
                            Quick Actions
                        </h2>

                        <div className="flex flex-col gap-4">

                            <Link
                                to="/create-task"
                                className="bg-blue-600 text-white p-3 rounded-lg text-center font-semibold hover:bg-blue-700"
                            >
                                Create Task
                            </Link>

                            <Link
                                to="/tasks"
                                className="bg-green-600 text-white p-3 rounded-lg text-center font-semibold hover:bg-green-700"
                            >
                                View Tasks
                            </Link>

                            <Link
                                to="/daily-planner"
                                className="bg-purple-600 text-white p-3 rounded-lg text-center font-semibold hover:bg-purple-700"
                            >
                                AI Daily Planner
                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Dashboard;