import request from 'supertest';
import { app } from '../src/server';
import { rateLimiter } from '../src/middleware/rateLimit';
import { generateToken } from '../src/utils/jwt';

const TEST_IP = '203.0.113.1';

const resetRateLimit = () => {
  rateLimiter.resetKey?.(TEST_IP);
};

const authHeader = () => {
  const token = generateToken({ id: 1, name: 'TestUser' });
  return { Authorization: `Bearer ${token}` };
};

const withHeaders = (req: request.Test) =>
  req.set(authHeader()).set('X-Forwarded-For', TEST_IP);

describe('Server & rate limiter', () => {
  beforeEach(() => {
    resetRateLimit();
  });

  afterEach(() => {
    resetRateLimit();
  });

  it('returns 200 and JSON from GET /api/users', async () => {
    const response = await withHeaders(request(app).get('/api/users'));

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body[0]).toHaveProperty('id');
    expect(response.body[0]).toHaveProperty('email');

    console.log('GET /api/users passed with payload:', response.body);
  });

  it('responds 429 after 5 rapid requests', async () => {
    for (let count = 0; count < 5; count += 1) {
      const res = await withHeaders(request(app).get('/api/users'));
      expect(res.status).toBe(200);
    }

    const sixth = await withHeaders(request(app).get('/api/users'));

    expect(sixth.status).toBe(429);
    expect(sixth.body).toEqual({
      error: 'Too many requests, please slow down.',
    });

    console.log('Rate limiter triggered on 6th request to /api/users.');
  });
});

