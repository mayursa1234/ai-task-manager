import Groq from "groq-sdk";

const generateAIResponse = async (prompt) => {

    const groq = new Groq({
        apiKey: process.env.GROQ_API_KEY
    });

    const completion =
        await groq.chat.completions.create({
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],
            model: "llama-3.1-8b-instant"
        });

    return completion.choices[0].message.content;
};

export default generateAIResponse;