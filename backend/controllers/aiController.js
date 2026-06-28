import generateAIResponse from "../utils/gemini.js";

export const predictPriority = async (req, res) => {

    try {

        const { task } = req.body;

        const prompt = `
        Determine task priority.

        Task:
        ${task}

        Return ONLY one word:

        High
        Medium
        Low
        `;

        let priority =
            await generateAIResponse(prompt);

        priority = priority.trim();

        if (priority.includes("High")) {
            priority = "High";
        }

        else if (priority.includes("Low")) {
            priority = "Low";
        }

        else {
            priority = "Medium";
        }

        res.status(200).json({
            priority
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};

export const generateDailyPlan = async (req, res) => {

    try {

        const {
            tasks,
            availableHours
        } = req.body;

        const prompt = `
        You are a productivity planner.

        Tasks:
        ${tasks.join(", ")}

        Available Time:
        ${availableHours} hours

        Create a practical hourly schedule.

        Return only the schedule.
        `;

        const plan =
            await generateAIResponse(prompt);

        res.status(200).json({
            plan
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};

export const taskBreakdown = async (req, res) => {

    try {

        const { task } = req.body;

        const prompt = `
        Break this task into smaller actionable steps.

        Task:
        ${task}

        Return answer in numbered points.
        `;

        const response =
            await generateAIResponse(prompt);

        res.status(200).json({
            response
        });

    } catch (error) {

        console.log(
            "TASK BREAKDOWN ERROR:"
        );

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};