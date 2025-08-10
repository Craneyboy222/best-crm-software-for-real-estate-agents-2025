import request from 'supertest';
import app from '../src/app';
describe('API Endpoints', () => {
  it('GET /api/users should return all users', async () => {
    const response = await request(app).get('/api/users');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });
  it('POST /api/users should create a new user', async () => {
    const response = await request(app)
      .post('/api/users')
      .send({ name: 'Jane Doe', email: 'jane@example.com', role: 'sales' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });
});