import request from 'supertest';
import { app } from '../src/server';
import { generateToken } from '../src/utils/jwt';
import { rateLimiter } from '../src/middleware/rateLimit';

const testUser = { id: 1, name: 'TestUser' };
const TEST_IP = '198.51.100.5';

const resetRateLimit = () => {
  rateLimiter.resetKey?.(TEST_IP);
};

const withIp = (req: request.Test) => req.set('X-Forwarded-For', TEST_IP);

describe('Authentication middleware', () => {
  beforeEach(() => {
    resetRateLimit();
  });

  it('returns 401 when no token provided', async () => {
    const response = await withIp(request(app).get('/api/users/me'));

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ error: 'Unauthorized' });

    console.log('GET /api/users/me correctly rejected missing token.');
  });

  it('returns 401 for invalid token', async () => {
    const response = await withIp(
      request(app)
        .get('/api/users/me')
        .set('Authorization', 'Bearer invalid'),
    );

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ error: 'Unauthorized' });

    console.log('GET /api/users/me correctly rejected invalid token.');
  });

  it('accepts valid JWT and returns decoded user', async () => {
    const token = generateToken(testUser);

    const response = await withIp(
      request(app)
        .get('/api/users/me')
        .set('Authorization', `Bearer ${token}`),
    );

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject(testUser);

    console.log('GET /api/users/me returned user payload:', response.body);
  });
});

