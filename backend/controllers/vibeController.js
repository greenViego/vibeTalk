const Groq = require("groq-sdk");
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

exports.analyzeMessage = async (req, res) => {
  const { message, perspective } = req.body;
  const prompt = `Analyze this message: "${message}" from the perspective of a ${perspective}. 
  Return JSON only: { "warmth": 1-10, "aggression": 1-10, "risk": "low/med/high", "improved": "better version" }`;

  const chat = await groq.chat.completions.create({
    messages: [{ role: "user", content: prompt }],
    model: "llama-3.1-8b-instant",
    response_format: { type: "json_object" }
  });
  res.json(JSON.parse(chat.choices[0].message.content));
};