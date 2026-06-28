import Task from "../models/Task.js";

export const createTask = async (req, res) => {

    try {

        const {
            title,
            description,
            category,
            dueDate
        } = req.body;

        const task = await Task.create({

            userId: req.user._id,

            title,
            description,
            category,
            dueDate,

            priority: "Medium"

        });

        res.status(201).json(task);

    } catch (error) {

        console.log("CREATE TASK ERROR:", error);

        res.status(500).json({
            message: error.message
        });

    }

};

export const getTasks = async (req, res) => {

    try {

        const {
            status,
            priority,
            category,
            search,
            page = 1,
            limit = 20,
            sort = "newest"
        } = req.query;

        const filter = {
            userId: req.user._id
        };

        if (status)
            filter.status = status;

        if (priority)
            filter.priority = priority;

        if (category)
            filter.category = category;

        if (search) {

            filter.title = {
                $regex: search,
                $options: "i"
            };

        }

        let sortOption = {};

        if (sort === "newest") {

            sortOption = {
                createdAt: -1
            };

        }

        else if (sort === "oldest") {

            sortOption = {
                createdAt: 1
            };

        }

        else if (sort === "dueDate") {

            sortOption = {
                dueDate: 1
            };

        }

        const tasks = await Task.find(filter)
            .sort(sortOption)
            .skip((page - 1) * limit)
            .limit(Number(limit));

        const totalTasks =
            await Task.countDocuments(filter);

        res.status(200).json({

            totalTasks,

            currentPage:
                Number(page),

            totalPages:
                Math.ceil(
                    totalTasks / limit
                ),

            tasks

        });

    } catch (error) {

        console.log(
            "GET TASK ERROR:",
            error
        );

        res.status(500).json({
            message: error.message
        });

    }

};

export const getTaskById = async (req, res) => {

    try {

        const task =
            await Task.findOne({

                _id: req.params.id,

                userId:
                    req.user._id

            });

        if (!task) {

            return res.status(404).json({
                message: "Task not found"
            });

        }

        res.status(200).json(task);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

export const updateTask = async (req, res) => {

    try {

        const task =
            await Task.findOne({

                _id: req.params.id,

                userId:
                    req.user._id

            });

        if (!task) {

            return res.status(404).json({
                message: "Task not found"
            });

        }

        const updatedTask =
            await Task.findByIdAndUpdate(

                req.params.id,

                req.body,

                {
                    new: true
                }

            );

        res.status(200).json(
            updatedTask
        );

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

export const deleteTask = async (req, res) => {

    try {

        const task =
            await Task.findOne({

                _id: req.params.id,

                userId:
                    req.user._id

            });

        if (!task) {

            return res.status(404).json({
                message: "Task not found"
            });

        }

        await Task.findByIdAndDelete(
            req.params.id
        );

        res.status(200).json({

            message:
                "Task Deleted Successfully"

        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};