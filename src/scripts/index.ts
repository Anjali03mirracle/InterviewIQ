import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY,
  dangerouslyAllowBrowser: true,
});

export const chatSession = {
  async sendMessage(prompt: string) {
    const completion = await client.chat.completions.create({
  model: "nvidia/nemotron-3-ultra-550b-a55b:free",
  messages: [
    {
      role: "user",
      content: prompt,
    },
  ],
});

    return {
      response: {
        text: () => completion.choices[0]?.message?.content || "",
      },
    };
  },
};