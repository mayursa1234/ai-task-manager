import {
BrowserRouter,
Routes,
Route
}
from "react-router-dom";

import Login
from "./pages/Login";

import Register
from "./pages/Register";

import Dashboard
from "./pages/Dashboard";

import Tasks from "./pages/Tasks";
import CreateTask from "./pages/CreateTask";
import AIPlanner from "./pages/AIPlanner";
import EditTask from "./pages/EditTask";
import DailyPlanner from "./pages/DailyPlanner";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";



function App() {

return (

<BrowserRouter>

    <Navbar />

   <Routes>

    <Route path="/" element={<Login />} />

    <Route path="/register" element={<Register />} />

    <Route
        path="/dashboard"
        element={
            <ProtectedRoute>
                <Dashboard />
            </ProtectedRoute>
        }
    />

    <Route
        path="/tasks"
        element={
            <ProtectedRoute>
                <Tasks />
            </ProtectedRoute>
        }
    />

    <Route
        path="/create-task"
        element={
            <ProtectedRoute>
                <CreateTask />
            </ProtectedRoute>
        }
    />

    <Route
        path="/edit-task/:id"
        element={
            <ProtectedRoute>
                <EditTask />
            </ProtectedRoute>
        }
    />

    <Route
        path="/ai-planner"
        element={
            <ProtectedRoute>
                <AIPlanner />
            </ProtectedRoute>
        }
    />

    <Route
        path="/daily-planner"
        element={
            <ProtectedRoute>
                <DailyPlanner />
            </ProtectedRoute>
        }
    />

</Routes>

</BrowserRouter>
);

}

export default App;