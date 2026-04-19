const request = require('supertest');
const app = require('../src/app');

describe('POST /api/auth/token', () => {
  it('should return a token with valid credentials', async () => {
    const res = await request(app).post('/api/auth/token').send({
      clientId: 'test-client',
      clientSecret: 'demo-secret',
    });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.type).toBe('Bearer');
  });

  it('should return 400 if credentials are missing', async () => {
    const res = await request(app).post('/api/auth/token').send({});
    expect(res.statusCode).toBe(400);
  });

  it('should return 401 for invalid credentials', async () => {
    const res = await request(app).post('/api/auth/token').send({
      clientId: 'test-client',
      clientSecret: 'wrong-secret',
    });
    expect(res.statusCode).toBe(401);
  });
});

describe('POST /api/auth/verify', () => {
  let token;

  beforeAll(async () => {
    const res = await request(app).post('/api/auth/token').send({
      clientId: 'test-client',
      clientSecret: 'demo-secret',
    });
    token = res.body.token;
  });

  it('should verify a valid token', async () => {
    const res = await request(app).post('/api/auth/verify').send({ token });
    expect(res.statusCode).toBe(200);
    expect(res.body.valid).toBe(true);
  });

  it('should reject an invalid token', async () => {
    const res = await request(app).post('/api/auth/verify').send({ token: 'bad.token.here' });
    expect(res.statusCode).toBe(401);
    expect(res.body.valid).toBe(false);
  });
});
