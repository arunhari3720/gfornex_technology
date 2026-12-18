
const API_URL = import.meta.env.VITE_API_URL;

export const sendAIMessage = async (message, history = []) => {
  try {
    const response = await fetch(`${API_URL}/api/ai/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        history,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "AI request failed");
    }

    return data.reply;
  } catch (error) {
    console.error("AI Service Error:", error);
    throw error;
  }
};
