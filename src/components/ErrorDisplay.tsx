import React from 'react';
import {
  Alert,
  AlertTitle,
  Button,
  IconButton,
  Collapse,
  Box,
} from '@mui/material';
import { Close as CloseIcon, Refresh as RefreshIcon } from '@mui/icons-material';

interface ErrorDisplayProps {
  message: string;
  onDismiss?: () => void;
  onRetry?: () => void;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({
  message,
  onDismiss,
  onRetry,
}) => {
  return (
    <Collapse in>
      <Box sx={{ px: { xs: 2, sm: 3 }, pt: 2 }}>
        <Alert
          severity="error"
          variant="filled"
          action={
            <Box sx={{ display: 'flex', gap: 1 }}>
              {onRetry && (
                <Button
                  color="inherit"
                  size="small"
                  onClick={onRetry}
                  startIcon={<RefreshIcon />}
                  sx={{
                    fontWeight: 600,
                    '&:hover': {
                      bgcolor: 'rgba(255, 255, 255, 0.2)',
                    },
                  }}
                >
                  Retry
                </Button>
              )}
              {onDismiss && (
                <IconButton
                  aria-label="close"
                  color="inherit"
                  size="small"
                  onClick={onDismiss}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              )}
            </Box>
          }
          sx={{
            borderRadius: 2,
            '& .MuiAlert-message': {
              width: '100%',
            },
          }}
        >
          <AlertTitle sx={{ fontWeight: 600 }}>Error</AlertTitle>
          {message}
        </Alert>
      </Box>
    </Collapse>
  );
};
