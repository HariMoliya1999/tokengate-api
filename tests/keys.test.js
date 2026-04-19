const request = require('supertest');
const app = require('../src/app');

let authToken;

beforeAll(async () => {
  const res = await request(app).post('/api/auth/token').send({
    clientId: 'test-client',
    clientSecret: 'demo-secret',
  });
  authToken = res.body.token;
});

describe('GET /api/keys', () => {
  it('should return empty key list initially', async () => {
    const res = await request(app)
      .get('/api/keys')
      .set('Authorization', `Bearer ${authToken}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.keys).toBeInstanceOf(Array);
  });

  it('should return 401 without token', async () => {
    const res = await request(app).get('/api/keys');
    expect(res.statusCode).toBe(401);
  });
});

describe('POST /api/keys', () => {
  it('should create a new API key', async () => {
    const res = await request(app)
      .post('/api/keys')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ label: 'my-service-key' });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('key');
    expect(res.body.key).toMatch(/^tkg_/);
  });

  it('should return 400 if label is missing', async () => {
    const res = await request(app)
      .post('/api/keys')
      .set('Authorization', `Bearer ${authToken}`)
      .send({});
    expect(res.statusCode).toBe(400);
  });
});
