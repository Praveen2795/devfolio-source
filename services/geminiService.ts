// Session ID for maintaining chat context
let sessionId: string | null = null;

// Generate a unique session ID
const generateSessionId = (): string => {
  return `session_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
};

// API base URL - uses proxy in development, direct URL in production
const API_BASE_URL = import.meta.env.PROD 
  ? '/api' 
  : 'http://localhost:3001/api';

export const initializeChat = (): void => {
  if (!sessionId) {
    sessionId = generateSessionId();
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!sessionId) {
    initializeChat();
  }

  try {
    const response = await fetch(`${API_BASE_URL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: message,
        sessionId: sessionId,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      
      if (response.status === 429) {
        return "I'm receiving too many messages right now. Please wait a moment and try again.";
      }
      
      throw new Error(errorData.error || 'Failed to get response');
    }

    const data = await response.json();
    return data.response || "I'm sorry, I couldn't generate a response.";

  } catch (error) {
    console.error('Error sending message:', error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
  }
};

export const resetChat = (): void => {
  sessionId = generateSessionId();
};