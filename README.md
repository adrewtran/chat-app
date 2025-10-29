# AI Chat Assistant

A modern, production-ready AI chat application built with React, TypeScript, and Material-UI. Features multi-conversation support, real-time AI responses, and a beautiful, responsive interface.

![React](https://img.shields.io/badge/React-19-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue.svg)
![Material-UI](https://img.shields.io/badge/MUI-6-007FFF.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 🎯 Features

### Core Features
- ✅ **AI-Powered Chat** - Integrates with HuggingFace API for real AI responses
- ✅ **Mock Mode** - Test without API key using realistic mock responses
- ✅ **Multi-Conversation** - ChatGPT-like sidebar with multiple conversation threads
- ✅ **Persistent History** - Auto-save conversations to localStorage
- ✅ **Real-time Responses** - Fast, streaming-style message display
- ✅ **Error Handling** - Comprehensive error states with retry functionality

### UI/UX Features
- 🎨 **Material Design 3** - Professional, polished interface
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- ⚡ **Smooth Animations** - 60fps transitions and micro-interactions
- 🌓 **API Mode Toggle** - Switch between Mock and Real API on the fly
- 📋 **Copy to Clipboard** - Easy copying of AI responses
- ⌨️ **Keyboard Shortcuts** - Enter to send, Shift+Enter for new line
- 🎯 **Empty State** - Clickable example prompts to get started

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and npm
- **HuggingFace API Key** (optional, for Real API mode)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd servimatt
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

That's it! The app will start in **Mock Mode** (no API key needed).

### Using Real AI (Optional)

To enable real AI responses:

1. **Get your HuggingFace API key**
   - Visit: https://huggingface.co/settings/tokens
   - Create a new token (Read access is sufficient)
   - Copy the token

2. **Create environment file**
   ```bash
   cp env.example .env
   ```

3. **Add your API key to `.env`**
   ```env
   VITE_HUGGINGFACE_API_KEY=your_actual_api_key_here
   VITE_HUGGINGFACE_MODEL=meta-llama/Llama-3.2-3B-Instruct
   ```

4. **Restart the server**
   ```bash
   npm run dev
   ```

5. **Toggle to Real mode**
   - Click the switch in the header
   - Should show "Real" instead of "Mock"

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript 5.9
- **UI Library**: Material-UI (MUI) v6
- **Styling**: Emotion (CSS-in-JS)
- **Build Tool**: Vite 7
- **State Management**: React Context API
- **Persistence**: localStorage
- **AI API**: HuggingFace Router API (OpenAI-compatible)
- **Icons**: Material Icons

## 🏗️ Architecture

### Design Principles

The application follows **clean architecture** principles with clear separation of concerns:

```
┌─────────────────────────────────────────────┐
│           Presentation Layer                │
│  (React Components + Material-UI)          │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│          Application Layer                  │
│  (Context API + Custom Hooks)              │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│            Domain Layer                     │
│  (TypeScript Types + Business Logic)       │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│         Infrastructure Layer                │
│  (API Services + localStorage)             │
└─────────────────────────────────────────────┘
```

### Project Structure

```
servimatt/
├── src/
│   ├── components/          # UI Components (Presentational)
│   │   ├── ChatContainer.tsx    # Main layout orchestrator
│   │   ├── Sidebar.tsx          # Conversation list navigation
│   │   ├── Header.tsx           # App header with controls
│   │   ├── ChatHistory.tsx      # Message display area
│   │   ├── ChatInput.tsx        # Message input with auto-resize
│   │   ├── ChatMessage.tsx      # Individual message bubble
│   │   ├── LoadingIndicator.tsx # Loading animation
│   │   └── ErrorDisplay.tsx     # Error alert component
│   │
│   ├── context/             # State Management
│   │   └── ChatContext.tsx      # Global conversation state
│   │
│   ├── hooks/               # Business Logic
│   │   └── useChatHistory.ts    # Chat operations hook
│   │
│   ├── services/            # External Services
│   │   ├── aiService.ts         # HuggingFace API integration
│   │   └── storageService.ts    # localStorage operations
│   │
│   ├── types/               # TypeScript Definitions
│   │   └── chat.types.ts        # Type definitions
│   │
│   ├── utils/               # Utilities
│   │   └── helpers.ts           # Helper functions
│   │
│   ├── theme/               # UI Theme
│   │   └── theme.ts             # MUI theme configuration
│   │
│   ├── App.tsx              # Root component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
│
├── public/                  # Static assets
├── env.example              # Environment template
├── package.json             # Dependencies
└── README.md                # This file
```

### Key Architectural Patterns

#### 1. **Component Composition**
- Small, focused components with single responsibility
- Presentational components separate from business logic
- Easy to test, maintain, and reuse

#### 2. **Context + Hooks Pattern**
- **Context API**: Global state for conversations and settings
- **Custom Hooks**: Encapsulated business logic (e.g., `useChatHistory`)
- No prop drilling, clean component interfaces

#### 3. **Service Layer**
- **aiService**: Handles API communication with HuggingFace
- **storageService**: Manages localStorage persistence
- Easy to mock, test, and swap implementations

#### 4. **Type-First Development**
- Full TypeScript coverage with strict mode
- Interfaces defined upfront in `types/` directory
- Type safety throughout the application

#### 5. **Unidirectional Data Flow**
```
User Action → Hook → Context → Service → API
     ↓
  Update Context State
     ↓
Components Re-render
```

## 📖 Usage

### Creating Conversations

1. Click **"New Thread"** button in the sidebar
2. Type your message and press **Enter**
3. The conversation title auto-generates from your first message
4. Switch between conversations by clicking them in the sidebar

### Sending Messages

- **Type** your message in the input field
- **Press Enter** to send
- **Press Shift+Enter** to add a new line
- Click the **send button** (paper plane icon)

### Managing Conversations

- **Switch**: Click any conversation in the sidebar
- **Delete**: Click the three-dot menu (⋮) → Delete
- **Clear All**: Click the trash icon in the header
- **Auto-save**: All changes saved automatically

### API Modes

- **Mock Mode**: Use without API key (default)
  - Realistic mock responses
  - Instant replies
  - Perfect for testing and demos

- **Real Mode**: Use HuggingFace API
  - Actual AI responses
  - Requires API key
  - Toggle in the header

## 🔧 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `VITE_HUGGINGFACE_API_KEY`
   - `VITE_HUGGINGFACE_MODEL`
4. Deploy!

### Deploy to Netlify

1. Push your code to GitHub
2. Import project in Netlify
3. Add environment variables in Netlify settings
4. Deploy!

## 🎨 Recommended Models

The app uses the modern HuggingFace Router API. Recommended models:

- **meta-llama/Llama-3.2-3B-Instruct** (default, fast)
- **meta-llama/Llama-3.1-8B-Instruct** (better quality)
- **mistralai/Mistral-7B-Instruct-v0.3** (good alternative)
- **Qwen/Qwen2.5-7B-Instruct** (Chinese + English)

All models work with the free tier.

## 🐛 Troubleshooting

### "Invalid API key"
- Check your `.env` file
- No quotes around the API key
- Verify at https://huggingface.co/settings/tokens

### "Model not found"
- Use recommended model names from above
- Check spelling in `.env` file
- Try default: `meta-llama/Llama-3.2-3B-Instruct`

### Slow responses
- First request is slower (model loading)
- Try smaller model (3B instead of 8B)
- Use Mock mode for testing

### Messages not saving
- Check browser allows localStorage
- Clear localStorage and refresh
- Check browser console for errors

## 📄 License

This project is created for demonstration purposes.

## 🙏 Acknowledgments

- React team for the excellent framework
- Material-UI team for the beautiful components
- HuggingFace for providing free AI models
- Vite for the blazing-fast build tool

---

**Made with ❤️ for the Frontend Engineer Assessment**
