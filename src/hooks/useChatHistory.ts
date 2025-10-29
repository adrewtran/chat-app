import { useCallback, useEffect, useRef } from 'react';
import { useChatContext } from '../context/ChatContext';
import { sendPrompt } from '../services/aiService';
import { generateId } from '../utils/helpers';
import { Message } from '../types/chat.types';

export const useChatHistory = () => {
  const {
    currentConversation,
    isLoading,
    error,
    addMessage,
    setLoading,
    setError,
    apiMode,
  } = useChatContext();

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentConversation?.messages]);

  const sendMessage = useCallback(
    async (prompt: string) => {
      if (!prompt.trim()) {
        setError('Please enter a message');
        return;
      }

      if (isLoading) {
        return; // Prevent sending while already loading
      }

      // Clear any previous errors
      setError(null);

      // Add user message
      const userMessage: Message = {
        id: generateId(),
        role: 'user',
        content: prompt.trim(),
        timestamp: Date.now(),
      };
      addMessage(userMessage);

      // Set loading state
      setLoading(true);

      try {
        // Call AI service
        const response = await sendPrompt(prompt.trim(), {
          mode: apiMode,
        });

        if (response.error) {
          // Add error message
          const errorMessage: Message = {
            id: generateId(),
            role: 'assistant',
            content: response.error,
            timestamp: Date.now(),
            error: true,
          };
          addMessage(errorMessage);
          setError(response.error);
        } else {
          // Add assistant message
          const assistantMessage: Message = {
            id: generateId(),
            role: 'assistant',
            content: response.content,
            timestamp: Date.now(),
          };
          addMessage(assistantMessage);
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
        
        // Add error message to chat
        const errorMsg: Message = {
          id: generateId(),
          role: 'assistant',
          content: errorMessage,
          timestamp: Date.now(),
          error: true,
        };
        addMessage(errorMsg);
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    },
    [isLoading, apiMode, addMessage, setLoading, setError]
  );

  return {
    messages: currentConversation?.messages || [],
    isLoading,
    error,
    sendMessage,
    messagesEndRef,
  };
};
