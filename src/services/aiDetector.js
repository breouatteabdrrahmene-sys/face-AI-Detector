export async function analyzeFace(imageFile) {
  const formData = new FormData();

  formData.append("media", imageFile);
  formData.append("models", "genai");
  formData.append("api_user", "91782153");
  formData.append("api_secret", "n6Cu9TWY5x2a6ZsQTYVBXVjvemzeWRiC");

  const response = await fetch("https://api.sightengine.com/1.0/check.json", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("API request failed");
  }

  const data = await response.json();

  const aiScore = data?.type?.ai_generated ?? 0;
  const humanScore = 1 - aiScore;

  return {
    result: aiScore > humanScore ? "AI GENERATED FACE" : "REAL FACE",
    confidence: `${Math.max(aiScore, humanScore) * 100}%`,
    details: data,
  };
}
