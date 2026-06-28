import Task from "../models/Task.js";

export const getDashboardStats = async (req, res) => {

    try {

        const userId = req.user._id;

        const totalTasks =
            await Task.countDocuments({ userId });

        const completedTasks =
            await Task.countDocuments({
                userId,
                status: "Completed"
            });

        const pendingTasks =
            await Task.countDocuments({
                userId,
                status: "Pending"
            });

        const highPriorityTasks =
            await Task.countDocuments({
                userId,
                priority: "High"
            });

        const completionRate =
            totalTasks > 0
                ? ((completedTasks / totalTasks) * 100).toFixed(2)
                : 0;

        res.status(200).json({

            totalTasks,
            completedTasks,
            pendingTasks,
            highPriorityTasks,
            completionRate

        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};