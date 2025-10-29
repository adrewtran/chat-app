import React, { useState } from 'react';
import { Box, Fade, useMediaQuery, useTheme } from '@mui/material';
import { useChatContext } from '../context/ChatContext';
import { useChatHistory } from '../hooks/useChatHistory';
import { Header } from './Header';
import { ChatHistory } from './ChatHistory';
import { ChatInput } from './ChatInput';
import { ErrorDisplay } from './ErrorDisplay';
import { Sidebar } from './Sidebar';

export const ChatContainer: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const {
    conversations,
    currentConversationId,
    apiMode,
    setApiMode,
    clearHistory,
    createNewConversation,
    switchConversation,
    deleteConversation,
    setError,
  } = useChatContext();

  const { messages, isLoading, error, sendMessage, messagesEndRef } =
    useChatHistory();

  const handleClearHistory = () => {
    if (
      window.confirm(
        'Are you sure you want to clear all conversations? This cannot be undone.'
      )
    ) {
      clearHistory();
    }
  };

  const handleDismissError = () => {
    setError(null);
  };

  const handleMobileToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleSwitchConversation = (conversationId: string) => {
    switchConversation(conversationId);
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const handleNewConversation = () => {
    createNewConversation();
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const totalMessages = conversations.reduce(
    (sum, conv) => sum + conv.messages.length,
    0
  );

  return (
    <Box
      sx={{
        display: 'flex',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
      }}
    >
      {/* Sidebar */}
      <Sidebar
        conversations={conversations}
        currentConversationId={currentConversationId}
        onNewConversation={handleNewConversation}
        onSwitchConversation={handleSwitchConversation}
        onDeleteConversation={deleteConversation}
        mobileOpen={mobileOpen}
        onMobileToggle={handleMobileToggle}
      />

      {/* Main Content */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          bgcolor: 'background.default',
        }}
      >
        <Header
          apiMode={apiMode}
          onApiModeChange={setApiMode}
          onClearHistory={handleClearHistory}
          messageCount={totalMessages}
          onMenuClick={isMobile ? handleMobileToggle : undefined}
        />

        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          {error && !isLoading && (
            <Fade in>
              <Box>
                <ErrorDisplay message={error} onDismiss={handleDismissError} />
              </Box>
            </Fade>
          )}

          <ChatHistory
            messages={messages}
            isLoading={isLoading}
            messagesEndRef={messagesEndRef}
            onSuggestionClick={sendMessage}
          />

          <ChatInput onSendMessage={sendMessage} disabled={isLoading} />
        </Box>
      </Box>
    </Box>
  );
};
