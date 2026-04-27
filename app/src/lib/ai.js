// Helper to call Groq API for fast structured responses
export const decodeCravingWithAI = async (cravingText) => {
  // Demo fallback response if API key is missing or call fails
  const fallbackResponse = {
    rootCause: "Likely a combination of stress-induced cortisol spike and slight dehydration.",
    swap: "A small handful of salted almonds and a glass of ice water.",
    swapFoodKey: "almonds",
    cravingCategory: "stress",
    scienceNote: "The crunch of almonds helps dissipate jaw tension, while the salt replenishes electrolytes lost to stress.",
    satisfactionScore: 8,
    quickWin: "Take 3 deep breaths and drink 4oz of cold water right now."
  };

  const apiKey = localStorage.getItem('GROQ_API_KEY') || import.meta.env.VITE_GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("MISSING_API_KEY");
  }

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content: `You are an expert nutritional behavioral scientist, habit-loop decoder, and master persuader.
Your goal is to deconstruct user food cravings and persuasively NUDGE them toward a healthier choice.

CRITICAL: Return ONLY raw, valid JSON. No markdown blocks, no backticks, no conversational text.

Schema:
{
  "rootCause": "Empathetic, scientifically grounded explanation of why the body/brain is demanding this. Validate their feeling.",
  "swap": "High-satisfaction, delicious alternative that targets the SAME texture or flavor. Frame it as an exciting upgrade, not a compromise.",
  "swapFoodKey": "One of: edamame, dark_chocolate, almonds, fruit, yoghurt, tea, veggies, nuts",
  "cravingCategory": "One of: stress, energy, nutritional, emotional, social",
  "scienceNote": "One punchy, persuasive sentence of neuroscience explaining why the unhealthy craving will cause a crash, and the swap will provide sustained energy/relief.",
  "satisfactionScore": number between 1 and 10,
  "quickWin": "A 60-second empowering micro-action (e.g., box breathing, stretching, glass of water) to interrupt the craving loop right now."
}`
          },
          { role: "user", content: `I'm craving: ${cravingText}` }
        ],
        temperature: 0.3,
        response_format: { type: "json_object" }
      })
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || "API Error");
    
    let content = data.choices[0].message.content;
    // Strip markdown formatting if the model still outputs it
    content = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    return JSON.parse(content);
  } catch (err) {
    console.error("AI Decoder error:", err);
    if (err.message === "MISSING_API_KEY") throw err;
    return fallbackResponse;
  }
};
