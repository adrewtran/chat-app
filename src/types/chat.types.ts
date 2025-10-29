export type MessageRole = 'user' | 'assistant';

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: number;
  error?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
}

export interface ChatState {
  conversations: Conversation[];
  currentConversationId: string | null;
  isLoading: boolean;
  error: string | null;
}

export type APIMode = 'mock' | 'real';

export interface AIServiceConfig {
  mode: APIMode;
  apiKey?: string;
  model?: string;
}

export interface AIResponse {
  content: string;
  error?: string;
}

export interface ChatContextType extends ChatState {
  currentConversation: Conversation | null;
  addMessage: (message: Message) => void;
  createNewConversation: () => void;
  switchConversation: (conversationId: string) => void;
  deleteConversation: (conversationId: string) => void;
  clearHistory: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  apiMode: APIMode;
  setApiMode: (mode: APIMode) => void;
}
