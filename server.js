import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

dotenv.config({ path: '.env.local' });

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Security Middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:", "blob:"],
      connectSrc: ["'self'", "https://generativelanguage.googleapis.com"],
    },
  },
  crossOriginEmbedderPolicy: false, // Allow loading external images
  crossOriginResourcePolicy: { policy: "cross-origin" },
}));

// Other Middleware
app.use(cors());
app.use(express.json());

// Hide X-Powered-By header
app.disable('x-powered-by');

// Store chat sessions in memory (use Redis in production)
const chatSessions = new Map();

// Initialize Gemini
const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// System instruction for the AI
const AI_SYSTEM_INSTRUCTION = `You are Praveen's personal AI assistant on his portfolio website. You have deep knowledge about:
- His background as a Senior Generative AI Data Scientist with 6+ years of experience
- His technical skills: Python, SQL, C++, AWS, LLMs, AI Agents, LangChain, PyTorch
- His projects: Enterprise LLM Orchestrator, Financial Llama 3 Fine-tune, Real-time Fraud Detection Agent, Neural Search Engine
- His expertise in fine-tuning large language models and developing autonomous AI agents

Be helpful, concise, and professional. If asked about something not related to Praveen or his work, politely redirect the conversation.`;

// Rate limiting (simple in-memory implementation)
const rateLimiter = new Map();
const RATE_LIMIT_WINDOW = 60000; // 1 minute
const MAX_REQUESTS = 20; // 20 requests per minute

const checkRateLimit = (ip) => {
  const now = Date.now();
  const userRequests = rateLimiter.get(ip) || [];
  
  // Filter requests within the window
  const recentRequests = userRequests.filter(time => now - time < RATE_LIMIT_WINDOW);
  
  if (recentRequests.length >= MAX_REQUESTS) {
    return false;
  }
  
  recentRequests.push(now);
  rateLimiter.set(ip, recentRequests);
  return true;
};

// API endpoint for chat
app.post('/api/chat', async (req, res) => {
  try {
    const clientIP = req.ip || req.connection.remoteAddress;
    
    // Check rate limit
    if (!checkRateLimit(clientIP)) {
      return res.status(429).json({ 
        error: 'Too many requests. Please wait a moment before trying again.' 
      });
    }

    const { message, sessionId } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Sanitize input (basic XSS prevention)
    const sanitizedMessage = message
      .slice(0, 1000) // Limit message length
      .replace(/<[^>]*>/g, ''); // Remove HTML tags

    // Get or create chat session
    let chatSession = chatSessions.get(sessionId);
    
    if (!chatSession) {
      chatSession = genAI.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: AI_SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });
      
      if (sessionId) {
        chatSessions.set(sessionId, chatSession);
      }
    }

    const result = await chatSession.sendMessage({ message: sanitizedMessage });
    const responseText = result.text || "I'm sorry, I couldn't generate a response.";

    res.json({ response: responseText });

  } catch (error) {
    console.error('Chat API Error:', error);
    res.status(500).json({ 
      error: 'Failed to process your message. Please try again.' 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(join(__dirname, 'dist', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
