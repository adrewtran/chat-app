import React from 'react';
import {
  Box,
  Paper,
  Avatar,
  Typography,
  CircularProgress,
  Fade,
} from '@mui/material';
import { SmartToy as BotIcon } from '@mui/icons-material';

export const LoadingIndicator: React.FC = () => {
  return (
    <Fade in timeout={300}>
      <Box
        sx={{
          display: 'flex',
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
            bgcolor: 'secondary.main',
            boxShadow: 2,
          }}
        >
          <BotIcon />
        </Avatar>

        {/* Loading Content */}
        <Paper
          elevation={1}
          sx={{
            px: 3,
            py: 2,
            borderRadius: 3,
            borderTopLeftRadius: 4,
            bgcolor: 'grey.100',
            display: 'flex',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <CircularProgress
            size={20}
            thickness={4}
            sx={{ color: 'primary.main' }}
          />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                fontWeight: 500,
              }}
            >
              AI is thinking
            </Typography>
            <Box
              sx={{
                display: 'flex',
                gap: 0.3,
              }}
            >
              {[0, 1, 2].map((i) => (
                <Box
                  key={i}
                  sx={{
                    width: 4,
                    height: 4,
                    borderRadius: '50%',
                    bgcolor: 'primary.main',
                    animation: 'bounce 1.4s infinite ease-in-out',
                    animationDelay: `${i * 0.16}s`,
                    '@keyframes bounce': {
                      '0%, 80%, 100%': {
                        transform: 'scale(0)',
                        opacity: 0.5,
                      },
                      '40%': {
                        transform: 'scale(1)',
                        opacity: 1,
                      },
                    },
                  }}
                />
              ))}
            </Box>
          </Box>
        </Paper>
      </Box>
    </Fade>
  );
};
