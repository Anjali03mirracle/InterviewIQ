import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY,
  dangerouslyAllowBrowser: true,
});

export const chatSession = {
  async sendMessage(prompt: string) {
    try {
      const completion = await client.chat.completions.create({
        model: "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      });

      console.log(
        "COMPLETION FULL:",
        JSON.stringify(completion, null, 2)
      );

      return {
        response: {
          text: () => {
            if (
              !completion ||
              !completion.choices ||
              completion.choices.length === 0
            ) {
              throw new Error("No choices returned from OpenRouter");
            }

            return completion.choices[0].message?.content ?? "";
          },
        },
      };
    } catch (error) {
      console.error("OPENROUTER ERROR:", error);
      throw error;
    }
  },
};