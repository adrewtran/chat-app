import { AIServiceConfig, AIResponse } from '../types/chat.types';

// Mock responses for demonstration
const MOCK_RESPONSES = [
  "That's an interesting question! Let me think about that...",
  "Based on what you've shared, I would suggest considering multiple perspectives on this topic.",
  "I understand your query. Here's what I can tell you about that...",
  "Great question! This is a complex topic that has several important aspects to consider.",
  "I appreciate your curiosity. Let me provide you with some insights on this matter.",
  "That's a thoughtful inquiry. Here's my perspective based on the information available...",
  "Excellent point! I think we should examine this from different angles.",
  "I see what you're asking about. This is definitely worth exploring in more detail.",
];

/**
 * Get a random mock response with realistic delay
 */
const getMockResponse = async (prompt: string): Promise<AIResponse> => {
  // Simulate network delay (500-2000ms)
  const delay = Math.random() * 1500 + 500;
  await new Promise(resolve => setTimeout(resolve, delay));
  
  // Generate a contextual mock response
  const randomResponse = MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)];
  const contextualResponse = `${randomResponse}\n\nRegarding "${prompt.substring(0, 50)}${prompt.length > 50 ? '...' : ''}", I would add that this is a demonstration of the mock AI service. In production, this would be replaced with actual AI responses from HuggingFace or OpenAI.`;
  
  return { content: contextualResponse };
};

/**
 * Call HuggingFace Router API (New OpenAI-compatible endpoint)
 * Reference: https://router.huggingface.co/v1/chat/completions
 */
const getHuggingFaceResponse = async (
  prompt: string,
  config: AIServiceConfig
): Promise<AIResponse> => {
  const apiKey = config.apiKey || import.meta.env.VITE_HUGGINGFACE_API_KEY;

  const model = config.model || import.meta.env.VITE_HUGGINGFACE_MODEL || 'meta-llama/Llama-3.2-3B-Instruct';
  
  if (!apiKey) {
    throw new Error('HuggingFace API key is required for real mode. Please set VITE_HUGGINGFACE_API_KEY in your .env file or use Mock mode.');
  }

  // New HuggingFace Router API endpoint (OpenAI-compatible)
  const apiUrl = 'https://router.huggingface.co/v1/chat/completions';
  
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30s timeout
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: 500,
        temperature: 0.7,
        top_p: 0.9,
        stream: false,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      
      // Handle specific error cases
      if (response.status === 503) {
        throw new Error('Service temporarily unavailable. Please wait a moment and try again.');
      } else if (response.status === 401) {
        throw new Error('Invalid API key. Please check your HuggingFace API key in the .env file.');
      } else if (response.status === 403) {
        throw new Error('Access forbidden. Your API key may not have the required permissions.');
      } else if (response.status === 429) {
        throw new Error('Rate limit exceeded. Please try again in a minute.');
      } else if (response.status === 404) {
        throw new Error(`Model "${model}" not found. Try using "meta-llama/Llama-3.2-3B-Instruct" or "mistralai/Mistral-7B-Instruct-v0.3" in your .env file, or use Mock mode.`);
      } else if (response.status === 400) {
        const errorMessage = errorData.error?.message || errorData.message || 'Bad request';
        throw new Error(`Invalid request: ${errorMessage}. Please check your model name or try Mock mode.`);
      }
      
      const errorMessage = errorData.error?.message || errorData.message || `API request failed with status ${response.status}`;
      throw new Error(`HuggingFace API Error: ${errorMessage}`);
    }

    const data = await response.json();
    
    // OpenAI-compatible response format
    // Expected: { choices: [{ message: { content: "..." } }] }
    let content: string;
    
    if (data.choices && Array.isArray(data.choices) && data.choices.length > 0) {
      const choice = data.choices[0];
      content = choice.message?.content || choice.text || '';
    } else if (data.message?.content) {
      content = data.message.content;
    } else if (data.content) {
      content = data.content;
    } else if (typeof data === 'string') {
      content = data;
    } else {
      console.error('Unexpected response format:', data);
      throw new Error('Unexpected response format from API. The model may not be compatible. Try using Mock mode.');
    }

    if (!content || content.trim() === '') {
      throw new Error('Received empty response from API. Try using a different model or Mock mode.');
    }

    return { content: content.trim() };
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        throw new Error('Request timed out. Please try again.');
      }
      throw error;
    }
    throw new Error('An unexpected error occurred while calling the API');
  }
};

/**
 * Main function to send a prompt and get AI response
 */
export const sendPrompt = async (
  prompt: string,
  config: AIServiceConfig
): Promise<AIResponse> => {
  if (!prompt || prompt.trim() === '') {
    throw new Error('Prompt cannot be empty');
  }

  try {
    if (config.mode === 'mock') {
      return await getMockResponse(prompt);
    } else {
      return await getHuggingFaceResponse(prompt, config);
    }
  } catch (error) {
    if (error instanceof Error) {
      return { content: '', error: error.message };
    }
    return { content: '', error: 'An unknown error occurred' };
  }
};

