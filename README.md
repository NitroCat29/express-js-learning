# TypeScript Express Server

A TypeScript-based Express server skeleton with development tooling.

## Features

- **TypeScript** with strict mode enabled
- **Express.js** for web framework
- **Environment configuration** with validation
- **Hot-reload** during development with ts-node-dev
- **Path aliases** for clean imports
- **CORS** support
- **Source maps** for debugging

## Project Structure

```
src/
├── config/         # Configuration files
│   └── env.ts      # Environment variable loader and validator
├── routes/         # Route definitions
├── controllers/    # Request handlers
├── middleware/     # Custom middleware
├── models/         # Data models
├── utils/          # Utility functions
├── app.ts          # Express app configuration
└── server.ts       # Server bootstrap
```

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Copy the environment template and configure:

```bash
cp .env.example .env
```

3. Edit `.env` with your configuration:

```env
PORT=3000
NODE_ENV=development
JWT_SECRET=your-secret-key-here
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
CORS_ORIGIN=*
```

### Development

Run the development server with hot-reload:

```bash
npm run dev
```

The server will start on the configured PORT (default: 3000).

### Building

Build the TypeScript code to JavaScript:

```bash
npm run build
```

The compiled code will be in the `dist/` directory.

### Production

Run the compiled JavaScript in production:

```bash
npm start
```

## Path Aliases

The following path aliases are configured in `tsconfig.json`:

- `@config/*` → `src/config/*`
- `@routes/*` → `src/routes/*`
- `@controllers/*` → `src/controllers/*`
- `@middleware/*` → `src/middleware/*`
- `@models/*` → `src/models/*`
- `@utils/*` → `src/utils/*`

Example usage:

```typescript
import config from '@config/env';
import { someUtil } from '@utils/helper';
```

## Environment Variables

Required environment variables:

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode (development, test, production)
- `JWT_SECRET` - Secret key for JWT tokens
- `DATABASE_URL` - Database connection string

## Health Check

The server includes a health check endpoint:

```bash
GET /health
```

Response:

```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## License

ISC
