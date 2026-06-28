import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {

    const navigate = useNavigate();
    const { user, setUser } = useContext(AuthContext);

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);

        navigate("/");
    };

    if (!user) return null;

    return (

        <nav style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "15px 30px",
            backgroundColor: "#111827",
            color: "white"
        }}>

            <h2 style={{ fontWeight: "bold" }}>
                AI Task Manager
            </h2>

            <div style={{
                display: "flex",
                gap: "15px",
                alignItems: "center"
            }}>

                <Link style={{ color: "white", textDecoration: "none" }} to="/dashboard">
                    Dashboard
                </Link>

                <Link style={{ color: "white", textDecoration: "none" }} to="/tasks">
                    Tasks
                </Link>

                <Link style={{ color: "white", textDecoration: "none" }} to="/create-task">
                    Create
                </Link>

                <Link style={{ color: "white", textDecoration: "none" }} to="/ai-planner">
                    AI
                </Link>

                <Link style={{ color: "white", textDecoration: "none" }} to="/daily-planner">
                    Daily
                </Link>

                <span style={{ color: "#93c5fd", marginLeft: "10px" }}>
                    {user?.name}
                </span>

                <button
                    onClick={logout}
                    style={{
                        backgroundColor: "#ef4444",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "6px",
                        cursor: "pointer"
                    }}
                >
                    Logout
                </button>

            </div>

        </nav>

    );
};

export default Navbar;