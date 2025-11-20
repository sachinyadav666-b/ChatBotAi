import "dotenv/config";
import Groq from "groq-sdk";

const client = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const getOpenAIAPIResponse = async (message) => {
    try {
        const response = await client.chat.completions.create({
            model: "llama-3.1-8b-instant",   // Best free model
            messages: [
                {
                    role: "user",
                    content: message
                }
            ]
        });

        return response.choices[0].message.content;

    } catch (err) {
        console.error("Groq Error:", err);
        return "SigmaGPT backend: Groq service error.";
    }
};

export default getOpenAIAPIResponse;
