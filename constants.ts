import { Project, Experience } from './types';

export const PERSONAL_INFO = {
  name: "Praveen",
  role: "Senior Generative AI Data Scientist",
  tagline: "Architecting Intelligence with LLMs & Agents.",
  bio: "I am a Senior Generative AI Data Scientist with over 6 years of experience. My expertise lies in Python, SQL, C++, and AWS. I specialize in fine-tuning large language models, developing autonomous AI agents, and orchestrating complex LLM workflows for enterprise use cases.",
  email: "contact@praveenc.info",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com"
  }
};

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Enterprise LLM Orchestrator',
    description: 'A scalable multi-agent system built on AWS using LangChain and Bedrock to automate complex enterprise workflows. Features self-correction loops and RAG integration.',
    technologies: ['Python', 'AWS Bedrock', 'LangChain', 'Docker'],
    imageUrl: 'https://picsum.photos/seed/enterprise-ai/600/400',
    link: '#',
    github: '#',
    content: `
### Overview
The Enterprise LLM Orchestrator is a robust middleware platform designed to bridge the gap between raw LLM capabilities and business-critical workflows. In large organizations, a single prompt is rarely enough; tasks require planning, execution, verification, and formatting.

### Architecture
We utilized a multi-agent architecture where a "Supervisor" agent breaks down high-level user requests into sub-tasks.
- **Planner Agent**: Decomposes requests (e.g., "Generate a Q3 market report") into data retrieval, analysis, and writing tasks.
- **Worker Agents**: Specialized agents for SQL generation, Web Search (via SerpAPI), and Summarization.
- **Verifier Agent**: Checks the output against a set of constraints and hallucinations before presenting it to the user.

### Key Features
1. **Self-Correction Loops**: If the SQL agent generates an invalid query, the error message is fed back into the context, allowing the model to fix its own mistake.
2. **RAG Integration**: Connects to an internal vector database (Pinecone) to retrieve proprietary company documents.
3. **Audit Logging**: Every step of the chain is logged to CloudWatch for compliance and debugging.

### Tech Stack Details
- **Infrastructure**: AWS ECS (Fargate) for container orchestration.
- **LLM Provider**: AWS Bedrock (Claude 3.5 Sonnet and Llama 3).
- **Orchestration**: LangGraph for stateful multi-agent workflows.
    `
  },
  {
    id: '2',
    title: 'Financial Llama 3 Fine-tune',
    description: 'Fine-tuned Llama 3 70B on proprietary financial datasets using QLoRA techniques to improve sentiment analysis and report summarization accuracy by 45%.',
    technologies: ['PyTorch', 'Hugging Face', 'QLoRA', 'C++'],
    imageUrl: 'https://picsum.photos/seed/finance-data/600/400',
    link: '#',
    content: `
### The Challenge
General-purpose LLMs often fail to grasp the nuance of financial vernacular. Terms like "bullish", "hedging", or "short" have specific contexts that generic models miss or hallucinate.

### The Solution
We fine-tuned the Llama 3 70B parameter model on a curated dataset of:
- 50,000 Financial News Articles (Bloomberg, Reuters).
- 10,000 Earnings Call Transcripts.
- 5,000 Analyst Reports.

### Methodology
We employed **QLoRA (Quantized Low-Rank Adaptation)** to fine-tune this massive model on a single 8x A100 node.
1. **Quantization**: Loaded the base model in 4-bit NF4 format.
2. **LoRA Adapters**: Injected trainable rank-64 adapters into the attention layers.
3. **Training**: Trained for 3 epochs with a cosine learning rate scheduler.

### Results
- **Sentiment Accuracy**: Improved from 62% (Base Model) to 89% (Fine-tuned).
- **Summarization**: Qualitative metrics showed a 45% improvement in capturing key financial KPIs (EBITDA, EPS guidance).
    `
  },
  {
    id: '3',
    title: 'Real-time Fraud Detection Agent',
    description: 'An autonomous agent leveraging reinforcement learning and SQL-based feature stores to detect transaction anomalies in real-time.',
    technologies: ['Python', 'SQL', 'Spark', 'AWS SageMaker'],
    imageUrl: 'https://picsum.photos/seed/fraud-detect/600/400',
    link: '#',
    content: `
### Project Scope
Traditional fraud detection relies on static rule engines (e.g., "if transaction > $10k, flag it"). This project introduces an autonomous agent that learns from historical patterns and adapts to new fraud vectors in real-time.

### Implementation
The system is built on a **Lambda Architecture**:
- **Speed Layer**: Apache Spark Streaming processes incoming transactions.
- **Batch Layer**: Nightly training jobs on AWS SageMaker update the core policy model.

### The Agent
The agent treats fraud detection as a classification game.
- **State**: User transaction history, device fingerprint, geolocation, velocity.
- **Action**: Approve, Block, or Challenge (2FA).
- **Reward**: +1 for correct classification, -10 for false positive (blocking a real user), -100 for false negative (allowing fraud).

### Impact
Deployed to production handling 500 TPS (Transactions Per Second). Reduced false positive rate by 15%, saving the operations team approx. 200 hours of manual review per month.
    `
  },
  {
    id: '4',
    title: 'Neural Search Engine',
    description: 'Vector database backed semantic search engine optimized for legal document retrieval with sub-50ms latency.',
    technologies: ['C++', 'FAISS', 'Python', 'FastAPI'],
    imageUrl: 'https://picsum.photos/seed/neural-net/600/400',
    link: '#',
    content: `
### Background
Legal discovery requires finding relevant precedents among millions of documents. Keyword search is insufficient because it misses semantic meaning (e.g., searching for "breach of contract" should also find "failed to deliver goods").

### Solution
A high-performance semantic search engine using dense vector embeddings.

### Technical Deep Dive
1. **Embedding Model**: Used a domain-adapted BERT model to convert text into 768-dimensional vectors.
2. **Indexing**: Utilized **FAISS (Facebook AI Similarity Search)** with HNSW (Hierarchical Navigable Small World) graphs for approximate nearest neighbor search.
3. **C++ Optimization**: Wrote custom Python bindings for the C++ FAISS index to optimize memory management and query throughput.

### Performance
- **Latency**: Sub-50ms for P99 queries.
- **Scale**: Currently indexing 12 million legal documents.
- **Infrastructure**: Served via FastAPI on GPU-accelerated instances for real-time embedding generation.
    `
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: '1',
    role: 'Senior Generative AI Scientist',
    company: 'FutureTech AI Labs',
    period: '2022 - Present',
    description: 'Leading the Generative AI center of excellence. Spearheaded the development of internal RAG pipelines and reduced hallucination rates by 30% via RLHF.'
  },
  {
    id: '2',
    role: 'Lead Data Scientist',
    company: 'DataFlow Systems',
    period: '2019 - 2022',
    description: 'Designed and deployed large-scale recommendation engines serving 1M+ daily users. Migrated on-premise training clusters to AWS.'
  },
  {
    id: '3',
    role: 'Machine Learning Engineer',
    company: 'Innovate Corp',
    period: '2017 - 2019',
    description: 'Built computer vision models for quality control using TensorFlow and C++. Optimized SQL data pipelines for 10TB+ datasets.'
  }
];

// Context for the AI Assistant
export const AI_SYSTEM_INSTRUCTION = `
You are a helpful AI Assistant representing ${PERSONAL_INFO.name}, a ${PERSONAL_INFO.role}.
Your goal is to answer questions from visitors about Praveen's portfolio, experience in Generative AI, and technical skills.
Be professional, knowledgeable, and concise.

Key Strengths:
- Languages: Python, SQL, C++
- Cloud: AWS (SageMaker, Bedrock, EC2, Lambda)
- AI Areas: LLM Fine-tuning (QLoRA, PEFT), Agents (LangChain, AutoGPT), RAG, Orchestration.

Bio: ${PERSONAL_INFO.bio}
Contact: ${PERSONAL_INFO.email}

Projects:
${PROJECTS.map(p => `- ${p.title}: ${p.description} (Tech: ${p.technologies.join(', ')})`).join('\n')}

Experience:
${EXPERIENCE.map(e => `- ${e.role} at ${e.company} (${e.period}): ${e.description}`).join('\n')}

Praveen also writes technical blog posts about AI, MLOps, and engineering. Check out the blog section for his latest articles.

If asked about something not in this list, politely say you don't have that information but suggest contacting Praveen directly.
`;