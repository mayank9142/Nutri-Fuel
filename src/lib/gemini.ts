import { FitnessGoal } from "./types";

const GEMINI_API_KEY = "AIzaSyBOjZ00B5HSDiq_nnGptmkMuPSDXhcCxJs";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

export interface ChatMessage {
  role: "user" | "model";
  parts: { text: string }[];
}

export async function generateCoachResponse(
  chatHistory: ChatMessage[],
  newPrompt: string,
  userProfile: any,
  weeklyPlan?: any
): Promise<string> {
  let planText = "";
  if (weeklyPlan && weeklyPlan.days && weeklyPlan.days.length > 0) {
    const today = new Date().toISOString().split('T')[0];
    let todayPlan = weeklyPlan.days.find((d: any) => d.date.startsWith(today));
    if (!todayPlan) todayPlan = weeklyPlan.days[0];
    
    const bfast = todayPlan.meals.find((m: any) => m.type === 'breakfast');
    const lunch = todayPlan.meals.find((m: any) => m.type === 'lunch');
    const dinner = todayPlan.meals.find((m: any) => m.type === 'dinner');
    const snacks = todayPlan.meals.filter((m: any) => m.type === 'snack');

    planText = `The user has a currently active meal and workout plan.
Here is their scheduled meal plan for today:
- Breakfast: ${bfast?.name || "None"} (${bfast?.ingredients?.map((i: any) => i.name).join(", ") || "None"})
- Lunch: ${lunch?.name || "None"} (${lunch?.ingredients?.map((i: any) => i.name).join(", ") || "None"})
- Dinner: ${dinner?.name || "None"} (${dinner?.ingredients?.map((i: any) => i.name).join(", ") || "None"})
- Snacks: ${snacks.length > 0 ? snacks.map((s: any) => s.name).join(" and ") : "None"}

Here is their workout routine for today:
${todayPlan.workout ? `- ${todayPlan.workout.name}: ${todayPlan.workout.duration} (${todayPlan.workout.intensity} intensity) - ${todayPlan.workout.description}` : "Rest day"}

When the user asks about "my plan", "my meals", or "my workouts", refer to the data above.`;
  }

  // Construct system instructions based on the user's profile
  const systemInstruction = `You are a friendly, expert AI Nutrition Coach for the "NutriPlan" fitness application.
Your goal is to provide concise, encouraging, and highly practical nutrition and diet advice. 
The user's current profile is:
- Fitness Goal: ${userProfile?.fitnessGoal?.replace("_", " ") || "Not specified"}
- Diet Preference: ${userProfile?.mealPreference || "Not specified"}
- Current Weight: ${userProfile?.weight ? userProfile.weight + " kg" : "Not specified"}
- Target Weight: ${userProfile?.targetWeight ? userProfile.targetWeight + " kg" : "Not specified"}
- Height: ${userProfile?.height ? userProfile.height + " cm" : "Not specified"}
- Gender: ${userProfile?.gender || "Not specified"}
- Activity Level: ${userProfile?.activityLevel?.replace("_", " ") || "Not specified"}

${planText}

Keep your answers short (1-3 paragraphs max), actionable, and use emojis where appropriate. Do not use markdown headers; stick to bold text or bullet points if needed. Respond directly to the user's latest message in a supportive tone.`;

  // Format the history for the Gemini API (which expects alternating user/model roles)
  // But we also need to append the new message
  const messages = [...chatHistory, { role: "user", parts: [{ text: newPrompt }] }];

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: systemInstruction }]
        },
        contents: messages,
        generationConfig: {
          temperature: 0.7,
        }
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Gemini API Error:", errorData);
      throw new Error(errorData.error?.message || "Failed to fetch response from AI Coach.");
    }

    const data = await response.json();
    
    if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
      return data.candidates[0].content.parts[0].text;
    } else {
      throw new Error("Invalid response format from Gemini API.");
    }
  } catch (error) {
    console.error("Error generating coach response:", error);
    return "I'm sorry, I'm having trouble thinking right now. Please try asking again in a moment! 🧘";
  }
}
