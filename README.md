# Node API Demo

Minimal, production-style Node.js + TypeScript REST API demonstrating JWT authentication, rate limiting, global error handling, and OpenAPI-powered documentation. Designed as a clean starting point for secure backend services.

## Overview
- Express server with strict TypeScript configuration  
- JWT-based authentication middleware with reusable token utilities  
- Global rate limiter and centralized error handling  
- Swagger documentation served via swagger-ui-express  
- Automated test suite powered by Jest and Supertest

## Getting Started
```bash
git clone <repository-url>
cd node-api-demo
npm install
npm run dev
```

The development server runs on `http://localhost:4000` by default.

## Environment Variables
Create a `.env` file at the project root:
```
PORT=4000
JWT_SECRET=your-strong-secret
```

- `PORT` (optional): overrides the default server port  
- `JWT_SECRET` (required): secret used to sign and verify JWTs

## Authentication
All `/api/users` routes require a Bearer token issued via the JWT utility.
```
Authorization: Bearer <token>
```

Use `generateToken(payload)` from `src/utils/jwt.ts` to create tokens for development or testing.

## API Documentation
Interactive Swagger UI is available at:
```
GET http://localhost:4000/api-docs
```

The docs expose the Users endpoints and include a `bearerAuth` security scheme. Use the “Authorize” button to enter your JWT when trying out requests.

## Testing
Run the full Jest + Supertest suite:
```bash
npm test
```

The tests cover rate limiting, authentication failures, and successful authenticated calls.

## Project Structure
```
.
├── src
│   ├── docs
│   │   └── swagger.ts
│   ├── middleware
│   │   ├── auth.ts
│   │   ├── errorHandler.ts
│   │   └── rateLimit.ts
│   ├── routes
│   │   └── users.ts
│   ├── utils
│   │   └── jwt.ts
│   └── server.ts
├── tests
│   ├── auth.test.ts
│   ├── server.test.ts
│   └── setupEnv.ts
├── jest.config.js
├── tsconfig.json
└── README.md
```

## Production Notes
- Run `npm run build` to emit transpiled JavaScript into `dist/`  
- Start the compiled server with `npm start`  
- Ensure `JWT_SECRET` is set in each deployment target  
- Consider customizing swagger metadata, rate limit thresholds, and authentication according to your business domain
