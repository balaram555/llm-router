require("dotenv").config();
const OpenAI = require("openai");
const prompts = require("./prompts.json");
const logRoute = require("./logger");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.groq.com/openai/v1"
});

async function route_and_respond(message, intentData) {

  const intent = intentData.intent;
  const confidence = intentData.confidence;

  let finalResponse = "";

  if (intent === "unclear") {

    finalResponse =
      "I'm not sure what you're asking. Are you looking for help with coding, data analysis, writing improvement, or career advice?";

  } else {

    const systemPrompt = prompts[intent];

    const response = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message }
      ]
    });

    finalResponse = response.choices[0].message.content;
  }

  await logRoute({
    intent,
    confidence,
    user_message: message,
    final_response: finalResponse
  });

  return finalResponse;
}

module.exports = route_and_respond;