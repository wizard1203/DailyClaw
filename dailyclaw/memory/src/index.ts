import { MemoryStore } from './stores/memoryStore';
import { MemoryOperations } from './operations/memoryOperations';
import { MemoryQueries } from './queries/memoryQueries';
import { MemorySchema } from './schemas/memorySchema';

// Import stores
export * from './stores/memoryStore';

// Create singleton instances
export const memoryStore = new MemoryStore();
export const memoryOperations = new MemoryOperations(memoryStore);
export const memoryQueries = new MemoryQueries(memoryStore);

// Export schema
export { MemorySchema };

// Types
export type MemoryType = 'note' | 'idea' | 'reflection' | 'event' | 'conversation';
export type MemoryPriority = 'low' | 'medium' | 'high';

export interface Memory {
  id: string;
  type: MemoryType;
  priority: MemoryPriority;
  content: string;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface MemoryQuery {
  type?: MemoryType;
  startDate?: Date;
  endDate?: Date;
  keywords?: string[];
  limit?: number;
}
