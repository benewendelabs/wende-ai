// Wende.ai — Client OpenRouter (Chat IA — agrégateur LLM)
// Modèles supportés : GPT-5, GPT-4.1, GPT-4o, Claude Sonnet/Opus/Haiku, Gemini Ultra/Flash

export const CHAT_MODELS = {
  // Premium
  "gpt-5": { id: "openai/gpt-5", label: "GPT-5", tier: "premium", credits: 2 },
  "claude-opus-4.6": { id: "anthropic/claude-opus-4.6", label: "Claude Opus 4.6", tier: "premium", credits: 2 },
  "gemini-ultra-3": { id: "google/gemini-3.0-ultra", label: "Gemini 3.0 Ultra", tier: "premium", credits: 2 },
  // Standard
  "gpt-4.1": { id: "openai/gpt-4.1", label: "GPT-4.1", tier: "standard", credits: 1 },
  "gpt-4o": { id: "openai/gpt-4o", label: "GPT-4o", tier: "standard", credits: 1 },
  "claude-sonnet-4.6": { id: "anthropic/claude-sonnet-4.6", label: "Claude Sonnet 4.6", tier: "standard", credits: 1 },
  "gemini-flash-3": { id: "google/gemini-3.0-flash", label: "Gemini 3.0 Flash", tier: "standard", credits: 1 },
  // Léger
  "claude-haiku-4.5": { id: "anthropic/claude-haiku-4.5", label: "Claude Haiku 4.5", tier: "light", credits: 0.5 },
} as const;

export type ChatModelKey = keyof typeof CHAT_MODELS;

interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface ChatCompletionOptions {
  model: ChatModelKey;
  messages: ChatMessage[];
  temperature?: number;
  maxTokens?: number;
  stream?: boolean;
}

// Appel non-streaming vers OpenRouter
export async function chatCompletion({ model, messages, temperature = 0.7, maxTokens = 4096 }: ChatCompletionOptions) {
  const modelConfig = CHAT_MODELS[model];

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://wende.ai",
      "X-Title": "Wende.ai",
    },
    body: JSON.stringify({
      model: modelConfig.id,
      messages,
      temperature,
      max_tokens: maxTokens,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`[OpenRouter] Erreur ${response.status}: ${error}`);
  }

  return response.json();
}

// Appel streaming vers OpenRouter
export async function chatCompletionStream({ model, messages, temperature = 0.7, maxTokens = 4096 }: ChatCompletionOptions) {
  const modelConfig = CHAT_MODELS[model];

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://wende.ai",
      "X-Title": "Wende.ai",
    },
    body: JSON.stringify({
      model: modelConfig.id,
      messages,
      temperature,
      max_tokens: maxTokens,
      stream: true,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`[OpenRouter] Erreur streaming ${response.status}: ${error}`);
  }

  return response.body;
}
