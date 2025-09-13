export class Ai {
    static async getAiResponse(apiKey, userMessage) {
        try {
            const response = await fetch(
                "https://router.huggingface.co/v1/chat/completions",
                {
                    method: "POST",
                    headers: {
                        "Authorization": `Bearer ${apiKey}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        messages: [
                            {
                                role: "user",
                                content: userMessage,
                            },
                        ],
                        model: "openai/gpt-oss-120b:nscale",
                    })
                }
            );

            const data = await response.json();
            console.log("🤖 HuggingFace API response:", data);
            return data;
        } catch (error) {
            console.error("❌ Error calling HuggingFace API:", error);
            return { error: "Unable to reach HuggingFace API." };
        }
    }
}
