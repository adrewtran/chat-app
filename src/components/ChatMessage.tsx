import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Avatar,
  IconButton,
  Tooltip,
  Fade,
  Grow,
  Snackbar,
  Alert,
} from '@mui/material';
import {
  Person as PersonIcon,
  SmartToy as BotIcon,
  ContentCopy as CopyIcon,
  Error as ErrorIcon,
} from '@mui/icons-material';
import { Message } from '../types/chat.types';
import { formatTimestamp, copyToClipboard } from '../utils/helpers';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const [copied, setCopied] = useState(false);
  const [showSnackbar, setShowSnackbar] = useState(false);
  const isUser = message.role === 'user';
  const isError = message.error;

  const handleCopy = async () => {
    const success = await copyToClipboard(message.content);
    if (success) {
      setCopied(true);
      setShowSnackbar(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <>
      <Grow in timeout={500}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: isUser ? 'row-reverse' : 'row',
            alignItems: 'flex-start',
            gap: 1.5,
            mb: 3,
            px: { xs: 0, sm: 2 },
          }}
        >
          {/* Avatar */}
          <Avatar
            sx={{
              width: { xs: 36, sm: 40 },
              height: { xs: 36, sm: 40 },
              bgcolor: isUser
                ? 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)'
                : isError
                ? 'error.main'
                : 'secondary.main',
              boxShadow: 2,
            }}
          >
            {isUser ? (
              <PersonIcon />
            ) : isError ? (
              <ErrorIcon />
            ) : (
              <BotIcon />
            )}
          </Avatar>

          {/* Message Content */}
          <Box
            sx={{
              maxWidth: { xs: '75%', sm: '70%', md: '60%' },
              display: 'flex',
              flexDirection: 'column',
              gap: 0.5,
            }}
          >
            <Paper
              elevation={isUser ? 3 : 1}
              sx={{
                px: { xs: 2, sm: 2.5 },
                py: { xs: 1.5, sm: 2 },
                borderRadius: 3,
                position: 'relative',
                ...(isUser
                  ? {
                      background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
                      color: 'white',
                      borderTopRightRadius: 4,
                    }
                  : isError
                  ? {
                      bgcolor: 'error.lighter',
                      border: '1px solid',
                      borderColor: 'error.light',
                      borderTopLeftRadius: 4,
                    }
                  : {
                      bgcolor: 'grey.100',
                      borderTopLeftRadius: 4,
                    }),
                '&:hover .copy-button': {
                  opacity: 1,
                },
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  fontSize: { xs: '0.9rem', sm: '1rem' },
                  lineHeight: 1.6,
                  color: isUser ? 'white' : isError ? 'error.dark' : 'text.primary',
                }}
              >
                {message.content}
              </Typography>

              {/* Copy Button */}
              {!isUser && (
                <Fade in>
                  <IconButton
                    className="copy-button"
                    onClick={handleCopy}
                    size="small"
                    sx={{
                      position: 'absolute',
                      bottom: -30,
                      right: 0,
                      opacity: 0,
                      transition: 'opacity 0.2s',
                      bgcolor: copied ? 'success.main' : 'background.paper',
                      color: copied ? 'white' : 'text.secondary',
                      boxShadow: 1,
                      '&:hover': {
                        bgcolor: copied ? 'success.dark' : 'grey.200',
                      },
                    }}
                  >
                    <Tooltip title={copied ? 'Copied!' : 'Copy message'} arrow>
                      <CopyIcon fontSize="small" />
                    </Tooltip>
                  </IconButton>
                </Fade>
              )}
            </Paper>

            {/* Timestamp */}
            <Typography
              variant="caption"
              sx={{
                color: 'text.secondary',
                fontSize: '0.7rem',
                px: 1,
                textAlign: isUser ? 'right' : 'left',
              }}
            >
              {formatTimestamp(message.timestamp)}
            </Typography>
          </Box>
        </Box>
      </Grow>

      {/* Success Snackbar */}
      <Snackbar
        open={showSnackbar}
        autoHideDuration={2000}
        onClose={() => setShowSnackbar(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setShowSnackbar(false)}
          severity="success"
          variant="filled"
          sx={{ borderRadius: 2 }}
        >
          Message copied to clipboard!
        </Alert>
      </Snackbar>
    </>
  );
};
