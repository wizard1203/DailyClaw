import { OpenAI } from 'openai';
import { Anthropic } from '@anthropic-ai/sdk';

// Initialize AI clients
export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Configuration
export const AI_CONFIG = {
  defaultModel: process.env.DEFAULT_MODEL || 'gpt-4',
  maxTokens: parseInt(process.env.MAX_TOKENS || '4000'),
  temperature: parseFloat(process.env.TEMPERATURE || '0.7'),
} as const;

// Types
export type AIModel = 'gpt-4' | 'gpt-3.5-turbo' | 'claude-3-opus-20240229' | 'claude-3-sonnet-20240229' | 'claude-3-haiku-20240307';
export type AIService = 'openai' | 'anthropic';

export interface AIThinking {
  model: AIModel;
  service: AIService;
  temperature: number;
  maxTokens: number;
  systemPrompt: string;
}
