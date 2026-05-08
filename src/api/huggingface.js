import axios from 'axios';

const HF_API_URL =
  'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2';

export async function askHuggingFace(token, question, context) {
  if (!token) {
    throw new Error('AI token is not configured');
  }

  const systemPrompt = `You are the ISS Intelligence Dashboard Assistant. You can ONLY answer questions using the provided dashboard data below. Do not use any external knowledge. If the question cannot be answered from the provided data, respond exactly with: "I can only answer using the current ISS and news dashboard data."`;

  const fullPrompt = `${systemPrompt}\n\nDashboard Data:\n${context}\n\nUser Question: ${question}\n\nAssistant:`;

  const response = await axios.post(
    HF_API_URL,
    { inputs: fullPrompt, parameters: { max_new_tokens: 256, temperature: 0.3 } },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    }
  );

  const result = response.data;

  if (Array.isArray(result) && result.length > 0) {
    const generated = result[0].generated_text || '';
    const assistantStart = generated.indexOf('Assistant:');
    if (assistantStart !== -1) {
      return generated.slice(assistantStart + 'Assistant:'.length).trim();
    }
    return generated.trim();
  }

  if (typeof result === 'string') {
    return result.trim();
  }

  throw new Error('Unexpected response format from AI model');
}
