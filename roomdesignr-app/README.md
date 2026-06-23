# RoomDesignr — AI-Powered Interior Design Platform

## Overview

RoomDesignr is a web-based interior design platform that empowers users to visualize, plan, and style their living spaces through an intuitive drag-and-drop interface, AI-assisted recommendations, and real-time 3D room previews.

## Features

- **Style Quiz**: 8-question onboarding quiz to determine aesthetic preferences
- **Room Canvas**: Drag-and-drop 2D/3D room layout designer with grid snapping
- **Furniture Library**: Searchable catalog of furniture items with dimensions
- **AI Room Generator**: One-click full-room design based on room type + style + budget
- **3D Walkthrough**: First-person 3D navigation through designed rooms
- **Shop the Look**: Direct product links with price comparison across retailers

## Tech Stack

### Frontend
- React 18 + TypeScript
- Three.js / React Three Fiber for 3D rendering
- Zustand for state management
- Framer Motion for animations
- Tailwind CSS for styling
- Vite for build tooling

### Backend (Node.js)
- Express API
- PostgreSQL for relational data
- Redis for session caching

### AI Service (Python)
- FastAPI
- PyTorch for style classification
- OpenCV for AR room scanning

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Python 3.9+ (for AI service)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start backend server
npm run server

# Start AI service (requires Python)
npm run ai-service
```

### Development

The app runs on:
- Frontend: http://localhost:3000
- Backend API: http://localhost:4000
- AI Service: http://localhost:5000

## Project Structure

```
roomdesignr-app/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components
│   ├── store/          # Zustand state management
│   ├── styles/         # Global styles
│   ├── types/          # TypeScript type definitions
│   ├── hooks/          # Custom React hooks
│   └── utils/          # Utility functions
├── server/             # Express backend
├── ai_service/         # Python AI microservice
├── public/             # Static assets
└── package.json
```

## Pages

- `/` - Landing page with hero, features, gallery, pricing
- `/quiz` - Style quiz for onboarding
- `/dashboard` - User dashboard with saved designs
- `/editor/:designId` - Room editor with 2D/3D views
- `/shop/:designId` - Shop the look page

## Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| Primary | #2D3436 | Text, buttons, headers |
| Accent | #00B894 | CTAs, success states |
| Surface | #F8F9FA | Backgrounds |
| Elevated | #FFFFFF | Cards, modals |
| Border | #DFE6E9 | Dividers |
| Warm | #FDCB6E | Warnings, ratings |
| Cool | #74B9FF | Information, links |

## License

MIT

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request
