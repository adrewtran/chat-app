import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { ChatContextType, Conversation, Message, APIMode } from '../types/chat.types';
import {
  saveConversations,
  loadConversations,
  saveCurrentConversationId,
  loadCurrentConversationId,
  clearAllConversations,
  saveApiMode,
  loadApiMode,
} from '../services/storageService';
import { generateId } from '../utils/helpers';

const ChatContext = createContext<ChatContextType | undefined>(undefined);

interface ChatProviderProps {
  children: ReactNode;
}

/**
 * Generate a title from the first user message
 */
const generateConversationTitle = (messages: Message[]): string => {
  const firstUserMessage = messages.find((m) => m.role === 'user');
  if (firstUserMessage) {
    const content = firstUserMessage.content.trim();
    // Take first 50 chars or until first newline
    const title = content.split('\n')[0].substring(0, 50);
    return title.length < content.length ? `${title}...` : title;
  }
  return 'New Conversation';
};

/**
 * Create a new empty conversation
 */
const createEmptyConversation = (): Conversation => {
  return {
    id: generateId(),
    title: 'New Conversation',
    messages: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
};

export const ChatProvider: React.FC<ChatProviderProps> = ({ children }) => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiMode, setApiModeState] = useState<APIMode>('mock');

  // Load conversations and API mode on mount
  useEffect(() => {
    const loadedConversations = loadConversations();
    const loadedCurrentId = loadCurrentConversationId();
    const loadedApiMode = loadApiMode();

    setApiModeState(loadedApiMode);

    if (loadedConversations.length > 0) {
      setConversations(loadedConversations);
      // If there's a saved current ID and it exists, use it
      if (loadedCurrentId && loadedConversations.some((c) => c.id === loadedCurrentId)) {
        setCurrentConversationId(loadedCurrentId);
      } else {
        // Otherwise use the most recent conversation
        const mostRecent = loadedConversations.reduce((prev, current) =>
          current.updatedAt > prev.updatedAt ? current : prev
        );
        setCurrentConversationId(mostRecent.id);
      }
    } else {
      // Create first conversation
      const newConversation = createEmptyConversation();
      setConversations([newConversation]);
      setCurrentConversationId(newConversation.id);
    }
  }, []);

  // Save conversations whenever they change
  useEffect(() => {
    if (conversations.length > 0) {
      saveConversations(conversations);
    }
  }, [conversations]);

  // Save current conversation ID whenever it changes
  useEffect(() => {
    saveCurrentConversationId(currentConversationId);
  }, [currentConversationId]);

  const currentConversation =
    conversations.find((c) => c.id === currentConversationId) || null;

  const addMessage = (message: Message) => {
    setConversations((prev) =>
      prev.map((conv) => {
        if (conv.id === currentConversationId) {
          const updatedMessages = [...conv.messages, message];
          // Update title based on first user message if still "New Conversation"
          const title =
            conv.title === 'New Conversation' && message.role === 'user'
              ? generateConversationTitle(updatedMessages)
              : conv.title;

          return {
            ...conv,
            messages: updatedMessages,
            title,
            updatedAt: Date.now(),
          };
        }
        return conv;
      })
    );
  };

  const createNewConversation = () => {
    const newConversation = createEmptyConversation();
    setConversations((prev) => [newConversation, ...prev]);
    setCurrentConversationId(newConversation.id);
    setError(null);
  };

  const switchConversation = (conversationId: string) => {
    setCurrentConversationId(conversationId);
    setError(null);
  };

  const deleteConversation = (conversationId: string) => {
    setConversations((prev) => {
      const filtered = prev.filter((c) => c.id !== conversationId);
      
      // If we deleted the current conversation, switch to another one
      if (conversationId === currentConversationId) {
        if (filtered.length > 0) {
          setCurrentConversationId(filtered[0].id);
        } else {
          // Create a new conversation if none left
          const newConversation = createEmptyConversation();
          setCurrentConversationId(newConversation.id);
          return [newConversation];
        }
      }
      
      return filtered.length > 0 ? filtered : [createEmptyConversation()];
    });
  };

  const clearHistory = () => {
    clearAllConversations();
    const newConversation = createEmptyConversation();
    setConversations([newConversation]);
    setCurrentConversationId(newConversation.id);
    setError(null);
  };

  const setLoading = (loading: boolean) => {
    setIsLoading(loading);
  };

  const setApiMode = (mode: APIMode) => {
    setApiModeState(mode);
    saveApiMode(mode);
  };

  const value: ChatContextType = {
    conversations,
    currentConversationId,
    currentConversation,
    isLoading,
    error,
    addMessage,
    createNewConversation,
    switchConversation,
    deleteConversation,
    clearHistory,
    setLoading,
    setError,
    apiMode,
    setApiMode,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

export const useChatContext = (): ChatContextType => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChatContext must be used within a ChatProvider');
  }
  return context;
};
