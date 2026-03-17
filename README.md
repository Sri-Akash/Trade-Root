# TradeRoot — Hyperlocal Skill & Service Barter Network

## 🌿 Overview
TradeRoot is a hyperlocal skill and service barter network that enables neighbors to trade skills without money. The app uses a smart matching algorithm supporting multi-party trade chains, reputation-based "Root Points", and community-driven dispute resolution.

## Key Features
- **Skill Barter System**: Trade services like tutoring, carpentry, coding, cooking, etc.
- **Multi-Party Trade Chains**: Automatic detection of circular trades (A→B→C→A)
- **Root Points**: Reputation currency unlocking higher-value listings
- **Escrow Commitment System**: Scope and timeline confirmation before trades
- **Community Dispute Resolution**: High-reputation member panels
- **Hyperlocal Design**: 10km radius cap for neighborhood trust
- **Trade Circles**: Private barter pools for friend groups/complexes

## Tech Stack
- **Frontend**: React + Vite, TypeScript, TailwindCSS
- **Backend**: Python FastAPI
- **Database**: MongoDB
- **Database Admin**: MongoExpress
- **Containerization**: Docker Compose (dev), separate Docker configs (prod)

## Project Structure
```
/workspace
├── frontend/          # React + Vite + TypeScript frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── types/
│   │   └── context/
│   └── public/
├── backend/           # Python FastAPI backend
│   ├── app/
│   │   ├── api/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── core/
│   │   └── utils/
│   └── data/
├── docker/
│   ├── dev/          # Development Docker Compose
│   └── prod/         # Production Docker configs
└── README.md
```

## Getting Started (Development)
```bash
# Start all services with Docker Compose
docker-compose -f docker/dev/docker-compose.yml up --build
```

Access points:
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- MongoExpress: http://localhost:8081

## Architecture Details

### Matching Algorithm
The smart matching engine detects trade opportunities including:
- Direct 1:1 matches
- Multi-party circular chains (2-10 parties)
- Partial matches with Root Points top-up

### Root Points System
- Earned on successful trade completion
- Required for accessing premium skill listings
- Non-transferable reputation metric

### Escrow System
- Both parties confirm scope, timeline, deliverables
- Community arbitration for disputes
- Reputation impact on non-completion