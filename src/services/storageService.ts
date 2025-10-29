import { Conversation } from '../types/chat.types';

const CONVERSATIONS_KEY = 'ai-chat-conversations';
const CURRENT_CONVERSATION_KEY = 'ai-chat-current-conversation';
const API_MODE_KEY = 'ai-chat-api-mode';

/**
 * Save conversations to localStorage
 */
export const saveConversations = (conversations: Conversation[]): void => {
  try {
    const serialized = JSON.stringify(conversations);
    localStorage.setItem(CONVERSATIONS_KEY, serialized);
  } catch (error) {
    console.error('Failed to save conversations to localStorage:', error);
  }
};

/**
 * Load conversations from localStorage
 */
export const loadConversations = (): Conversation[] => {
  try {
    const serialized = localStorage.getItem(CONVERSATIONS_KEY);
    if (serialized === null) {
      return [];
    }
    return JSON.parse(serialized) as Conversation[];
  } catch (error) {
    console.error('Failed to load conversations from localStorage:', error);
    return [];
  }
};

/**
 * Save current conversation ID
 */
export const saveCurrentConversationId = (conversationId: string | null): void => {
  try {
    if (conversationId) {
      localStorage.setItem(CURRENT_CONVERSATION_KEY, conversationId);
    } else {
      localStorage.removeItem(CURRENT_CONVERSATION_KEY);
    }
  } catch (error) {
    console.error('Failed to save current conversation ID:', error);
  }
};

/**
 * Load current conversation ID
 */
export const loadCurrentConversationId = (): string | null => {
  try {
    return localStorage.getItem(CURRENT_CONVERSATION_KEY);
  } catch (error) {
    console.error('Failed to load current conversation ID:', error);
    return null;
  }
};

/**
 * Clear all conversations from localStorage
 */
export const clearAllConversations = (): void => {
  try {
    localStorage.removeItem(CONVERSATIONS_KEY);
    localStorage.removeItem(CURRENT_CONVERSATION_KEY);
  } catch (error) {
    console.error('Failed to clear conversations from localStorage:', error);
  }
};

/**
 * Save API mode preference
 */
export const saveApiMode = (mode: 'mock' | 'real'): void => {
  try {
    localStorage.setItem(API_MODE_KEY, mode);
  } catch (error) {
    console.error('Failed to save API mode:', error);
  }
};

/**
 * Load API mode preference
 */
export const loadApiMode = (): 'mock' | 'real' => {
  try {
    const mode = localStorage.getItem(API_MODE_KEY);
    return (mode === 'real' ? 'real' : 'mock') as 'mock' | 'real';
  } catch (error) {
    console.error('Failed to load API mode:', error);
    return 'mock';
  }
};
