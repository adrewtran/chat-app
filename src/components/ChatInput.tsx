import React, { useState, useRef } from 'react';
import {
  Box,
  TextField,
  IconButton,
  Paper,
  Typography,
  Tooltip,
  Fade,
  Zoom,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Send as SendIcon,
  KeyboardReturn as EnterIcon,
} from '@mui/icons-material';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  disabled,
}) => {
  const [input, setInput] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSendMessage(input);
      setInput('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <Paper
      elevation={8}
      sx={{
        borderTop: '1px solid',
        borderColor: 'divider',
        bgcolor: 'background.paper',
        p: { xs: 2, sm: 3 },
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          maxWidth: 900,
          mx: 'auto',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            gap: 1.5,
            alignItems: 'flex-end',
          }}
        >
          {/* Text Input */}
          <TextField
            multiline
            maxRows={6}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            disabled={disabled}
            placeholder="Type your message..."
            fullWidth
            variant="outlined"
            inputRef={textareaRef}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
                bgcolor: 'background.default',
                transition: 'all 0.2s',
                '& fieldset': {
                  borderColor: 'grey.300',
                  borderWidth: 2,
                },
                '&:hover fieldset': {
                  borderColor: 'primary.main',
                },
                '&.Mui-focused fieldset': {
                  borderColor: 'primary.main',
                  borderWidth: 2,
                },
                '&.Mui-disabled': {
                  bgcolor: 'grey.100',
                },
              },
              '& .MuiInputBase-input': {
                fontSize: { xs: '0.95rem', sm: '1rem' },
                py: 1.5,
                px: 2,
                '&::placeholder': {
                  color: 'text.secondary',
                  opacity: 0.7,
                },
              },
            }}
          />

          {/* Send Button */}
          <Zoom in={input.trim().length > 0 || disabled}>
            <Tooltip
              title={disabled ? 'Sending...' : 'Send message (Enter)'}
              arrow
            >
              <span>
                <IconButton
                  type="submit"
                  disabled={!input.trim() || disabled}
                  sx={{
                    width: { xs: 48, sm: 56 },
                    height: { xs: 48, sm: 56 },
                    background: input.trim() && !disabled
                      ? 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)'
                      : 'grey.300',
                    color: 'white',
                    transition: 'all 0.3s',
                    '&:hover': {
                      background: input.trim() && !disabled
                        ? 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)'
                        : 'grey.300',
                      transform: input.trim() && !disabled ? 'scale(1.05)' : 'none',
                      boxShadow: input.trim() && !disabled ? 6 : 0,
                    },
                    '&:disabled': {
                      color: 'grey.500',
                    },
                  }}
                >
                  <SendIcon />
                </IconButton>
              </span>
            </Tooltip>
          </Zoom>
        </Box>

        {/* Helper Text */}
        <Fade in={isFocused || input.length > 0}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mt: 1,
              px: 1,
            }}
          >
            <Typography
              variant="caption"
              sx={{
                color: 'text.secondary',
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                fontSize: { xs: '0.7rem', sm: '0.75rem' },
              }}
            >
              <EnterIcon sx={{ fontSize: 14 }} />
              {!isMobile && 'Press Enter to send, Shift+Enter for new line'}
              {isMobile && 'Enter to send'}
            </Typography>
            {input.length > 0 && (
              <Typography
                variant="caption"
                sx={{
                  color: input.length > 500 ? 'error.main' : 'text.secondary',
                  fontWeight: 500,
                }}
              >
                {input.length}
              </Typography>
            )}
          </Box>
        </Fade>
      </Box>
    </Paper>
  );
};
