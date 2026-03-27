
import { GoogleGenAI } from '@google/genai';

const apikey = import.meta.env.VITE_GOOGLE_API_KEY;

// Debug: Check if API key is loaded
if (!apikey) {
  console.warn('⚠️ API key not found! Check .env.local file');
}

async function run(prompt) {
  try {
    if (!apikey) {
      throw new Error('API key is not configured. Please set VITE_GOOGLE_API_KEY in .env.local');
    }

    if (!prompt || prompt.trim() === '') {
      throw new Error('Prompt cannot be empty');
    }

    const ai = new GoogleGenAI({
      apiKey: apikey,   
    });

    const tools = [
      {
        googleSearch: {},
      },
    ];

    const config = {
      thinkingConfig: {
        thinkingBudget: -1,
        maxOutputTokens: 20,
        temperature: 1,
        topP: 0.95,
        topK: 40,
      },
      tools,
    };

    const model = 'gemini-2.5-flash';

    const contents = [
      {
        role: 'user',
        parts: [{ text: prompt }],
      },
    ];

    const response = await ai.models.generateContentStream({
      model,
      config,
      contents,
    });

    let output = "";
    for await (const chunk of response) {
      if (chunk?.candidates?.[0]?.content?.parts?.[0]?.text) {
        output += chunk.candidates[0].content.parts[0].text;
      }
    }

    if (!output || output.trim() === '') {
      throw new Error('No response received from AI');
    }

    return output;
  } catch (error) {
    console.error('AI API Error:', error);
    
    if (error.message.includes('API')) {
      throw new Error('API Error: Check your internet connection or API key');
    } else if (error.message.includes('network')) {
      throw new Error('Network Error: Please check your connection');
    } else if (error.message.includes('timeout')) {
      throw new Error('Request Timeout: Please try again');
    } else {
      throw new Error(error.message || 'An error occurred while getting AI response');
    }
  }
}

export default run;
