import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Fade,
  Zoom,
} from '@mui/material';
import {
  Chat as ChatIcon,
  Lightbulb as LightbulbIcon,
} from '@mui/icons-material';
import { Message } from '../types/chat.types';
import { ChatMessage } from './ChatMessage';
import { LoadingIndicator } from './LoadingIndicator';

interface ChatHistoryProps {
  messages: Message[];
  isLoading: boolean;
  messagesEndRef: React.RefObject<HTMLDivElement | null>;
  onSuggestionClick?: (suggestion: string) => void;
}

const suggestionPrompts = [
  'What is artificial intelligence?',
  'Tell me a fun fact',
  'How can I improve my productivity?',
];

export const ChatHistory: React.FC<ChatHistoryProps> = ({
  messages,
  isLoading,
  messagesEndRef,
  onSuggestionClick,
}) => {
  if (messages.length === 0 && !isLoading) {
    return (
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 3,
        }}
      >
        <Fade in timeout={800}>
          <Box
            sx={{
              textAlign: 'center',
              maxWidth: 500,
              width: '100%',
            }}
          >
            {/* Icon */}
            <Zoom in timeout={600}>
              <Box
                sx={{
                  width: { xs: 80, sm: 100 },
                  height: { xs: 80, sm: 100 },
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #8b5cf6 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto',
                  mb: 3,
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.3)',
                }}
              >
                <ChatIcon
                  sx={{
                    fontSize: { xs: 40, sm: 50 },
                    color: 'white',
                  }}
                />
              </Box>
            </Zoom>

            {/* Title */}
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                mb: 1,
                background: 'linear-gradient(135deg, #0ea5e9 0%, #8b5cf6 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: { xs: '1.75rem', sm: '2rem' },
              }}
            >
              Start a Conversation
            </Typography>

            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ mb: 4, fontSize: { xs: '0.9rem', sm: '1rem' } }}
            >
              Ask me anything! I'm here to help you with your questions.
            </Typography>

            {/* Suggestions */}
            <Box>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 1,
                  mb: 2,
                }}
              >
                <LightbulbIcon
                  sx={{ fontSize: 18, color: 'warning.main' }}
                />
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    color: 'text.secondary',
                  }}
                >
                  Try Asking
                </Typography>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1.5,
                }}
              >
                {suggestionPrompts.map((prompt, index) => (
                  <Zoom
                    key={index}
                    in
                    timeout={800 + index * 100}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <Paper
                      elevation={0}
                      onClick={() => onSuggestionClick?.(prompt)}
                      sx={{
                        p: 2,
                        border: '1px solid',
                        borderColor: 'grey.200',
                        borderRadius: 2,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        '&:hover': {
                          borderColor: 'primary.main',
                          bgcolor: 'primary.50',
                          transform: 'translateY(-2px)',
                          boxShadow: 2,
                        },
                        '&:active': {
                          transform: 'translateY(0)',
                          boxShadow: 1,
                        },
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'text.primary',
                          fontWeight: 500,
                          fontSize: { xs: '0.85rem', sm: '0.9rem' },
                        }}
                      >
                        {prompt}
                      </Typography>
                    </Paper>
                  </Zoom>
                ))}
              </Box>
            </Box>
          </Box>
        </Fade>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        flex: 1,
        overflowY: 'auto',
        px: { xs: 2, sm: 3 },
        py: 3,
        '&::-webkit-scrollbar': {
          width: '8px',
        },
        '&::-webkit-scrollbar-track': {
          background: 'transparent',
        },
        '&::-webkit-scrollbar-thumb': {
          background: 'grey.300',
          borderRadius: '4px',
          '&:hover': {
            background: 'grey.400',
          },
        },
      }}
    >
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}
      {isLoading && <LoadingIndicator />}
      <div ref={messagesEndRef} />
    </Box>
  );
};
