const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.LLM_API_KEY,
});

exports.generateHint = async (assignment, userQuery) => {
  const prompt = `
You are a SQL mentor.

The student is solving this SQL assignment:

Title: ${assignment.title}
Question: ${assignment.question}

Student Query:
${userQuery}

IMPORTANT:
- DO NOT give the full solution query.
- DO NOT rewrite the correct query.
- Only provide a short conceptual hint.
- Guide them in the right direction.
- Keep answer under 3 sentences.
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are a helpful SQL mentor." },
      { role: "user", content: prompt }
    ],
    temperature: 0.4,
  });

  return response.choices[0].message.content;
};