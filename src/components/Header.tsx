import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Switch,
  Tooltip,
  useMediaQuery,
  useTheme,
  Fade,
} from '@mui/material';
import {
  Chat as ChatIcon,
  Delete as DeleteIcon,
  SmartToy as BotIcon,
  Menu as MenuIcon,
} from '@mui/icons-material';
import { APIMode } from '../types/chat.types';

interface HeaderProps {
  apiMode: APIMode;
  onApiModeChange: (mode: APIMode) => void;
  onClearHistory: () => void;
  messageCount: number;
  onMenuClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  apiMode,
  onApiModeChange,
  onClearHistory,
  messageCount,
  onMenuClick,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleToggle = () => {
    onApiModeChange(apiMode === 'mock' ? 'real' : 'mock');
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <Toolbar sx={{ minHeight: { xs: 64, sm: 70 } }}>
        {/* Menu Button (Mobile) */}
        {isMobile && onMenuClick && (
          <IconButton
            color="inherit"
            edge="start"
            onClick={onMenuClick}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
        )}

        {/* Logo and Title */}
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2,
              background: 'rgba(255, 255, 255, 0.95)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mr: 1.5,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            }}
          >
            <ChatIcon sx={{ color: 'primary.main', fontSize: 24 }} />
          </Box>
          <Box>
            <Typography
              variant="h6"
              component="h1"
              sx={{
                fontWeight: 700,
                color: 'white',
                fontSize: { xs: '1.1rem', sm: '1.25rem' },
                letterSpacing: '-0.5px',
              }}
            >
              AI Chat Assistant
            </Typography>
            {!isMobile && (
              <Typography
                variant="caption"
                sx={{
                  color: 'rgba(255, 255, 255, 0.85)',
                  fontSize: '0.75rem',
                }}
              >
                Powered by {apiMode === 'mock' ? 'Mock AI' : 'HuggingFace'}
              </Typography>
            )}
          </Box>
        </Box>

        {/* Controls */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* API Mode Toggle */}
          <Fade in>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(10px)',
                borderRadius: 3,
                px: { xs: 1, sm: 2 },
                py: 0.5,
              }}
            >
              {!isMobile && (
                <Typography
                  variant="caption"
                  sx={{
                    color: 'white',
                    fontWeight: 600,
                    mr: 1,
                    fontSize: '0.75rem',
                  }}
                >
                  {apiMode === 'mock' ? 'Mock' : 'Real'}
                </Typography>
              )}
              <Tooltip
                title={`Switch to ${apiMode === 'mock' ? 'Real' : 'Mock'} API`}
                arrow
              >
                <Switch
                  checked={apiMode === 'real'}
                  onChange={handleToggle}
                  size="small"
                  sx={{
                    '& .MuiSwitch-switchBase': {
                      color: 'white',
                      '&.Mui-checked': {
                        color: 'white',
                      },
                      '&.Mui-checked + .MuiSwitch-track': {
                        backgroundColor: 'rgba(255, 255, 255, 0.5)',
                      },
                    },
                    '& .MuiSwitch-track': {
                      backgroundColor: 'rgba(255, 255, 255, 0.3)',
                    },
                  }}
                />
              </Tooltip>
              {isMobile && (
                <BotIcon sx={{ color: 'white', fontSize: 18, ml: 0.5 }} />
              )}
            </Box>
          </Fade>

          {/* Clear History Button */}
          {messageCount > 0 && (
            <Fade in>
              <Tooltip title="Clear all conversations" arrow>
                <IconButton
                  onClick={onClearHistory}
                  size="small"
                  sx={{
                    background: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(10px)',
                    color: 'white',
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 0.25)',
                    },
                  }}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Fade>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};
