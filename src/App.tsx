import React from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { ChatProvider } from './context/ChatContext';
import { ChatContainer } from './components/ChatContainer';
import { theme } from './theme/theme';

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ChatProvider>
        <ChatContainer />
      </ChatProvider>
    </ThemeProvider>
  );
};

export default App;
