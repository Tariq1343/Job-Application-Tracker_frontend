# Jobeswipe - Job Application Platform

A clean, production-ready React + TypeScript frontend for job applications with swipe-like interface using explicit Apply/Reject buttons.

## Features

- 📱 Mobile-first responsive design
- 🎯 Job feed with Apply/Reject actions
- 👤 Profile management with resume upload
- 📊 Application tracking and history
- 🔔 Real-time notifications
- ⚙️ Settings and preferences
- 🎨 Clean green/white theme
- ⚡ Optimistic UI with undo functionality

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: TailwindCSS
- **State Management**: Zustand
- **Routing**: React Router v6
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Mock API**: Local mocks in `/src/mocks`

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment variables:
   ```bash
   cp .env.example .env
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
├── store/              # Zustand stores
├── mocks/              # Mock API data and handlers
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── hooks/              # Custom React hooks
```

## Switching from Mocks to Real API

1. Update `.env` file:
   ```
   VITE_API_BASE=https://your-api-domain.com/api
   VITE_MOCK_MODE=false
   VITE_WEBSOCKET_URL=wss://your-api-domain.com/ws
   ```

2. Replace mock API calls in `/src/mocks/api.ts` with real HTTP requests
3. Update WebSocket connection in `/src/utils/websocket.ts`
4. Configure authentication headers in API client

## Keyboard Shortcuts

- `Enter` - Apply to focused job
- `Escape` - Reject focused job  
- `U` - Undo last application

## Mock Data

The app includes comprehensive mock data:
- 12+ job listings with realistic details
- Mock user profile (Amreen)
- Simulated application flow
- Fake notification timeline
- Mock resume parsing

## Contributing

1. Follow the existing code style
2. Run `npm run lint` and `npm run format` before committing
3. Add tests for new features
4. Update documentation as needed

## License

MIT License