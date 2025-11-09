import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import { usersRouter } from './routes/users';
import { authenticate } from './middleware/auth';
import { rateLimiter } from './middleware/rateLimit';
import { errorHandler } from './middleware/errorHandler';
import { swaggerSpec } from './docs/swagger';

dotenv.config();

export const app = express();

if (process.env.NODE_ENV === 'test') {
  app.set('trust proxy', 1);
}
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

app.use(cors());
app.use(express.json());
app.use(rateLimiter);

const swaggerServe = swaggerUi.serve;
const swaggerSetup = swaggerUi.setup(swaggerSpec);
const swaggerPath = '/api-docs';
const isProduction = process.env.NODE_ENV === 'production';

if (!isProduction) {
  app.use(swaggerPath, swaggerServe, swaggerSetup);
}

app.use(authenticate);

if (isProduction) {
  app.use(swaggerPath, swaggerServe, swaggerSetup);
}

app.use('/api/users', usersRouter);

app.use(errorHandler);

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

