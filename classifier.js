require("dotenv").config();
const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.groq.com/openai/v1"
});

async function classify_intent(message) {

  const prompt = `
Classify the user's intent.

Possible intents:
code
data
writing
career
unclear

Return ONLY JSON like this:
{"intent":"code","confidence":0.92}

User message:
${message}
`;

  try {

    const response = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: "You are an intent classifier." },
        { role: "user", content: prompt }
      ]
    });

    const text = response.choices[0].message.content;

    const jsonMatch = text.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      return { intent: "unclear", confidence: 0 };
    }

    return JSON.parse(jsonMatch[0]);

  } catch (error) {

    console.error("Classifier error:", error.message);

    return {
      intent: "unclear",
      confidence: 0
    };

  }

}

module.exports = classify_intent;