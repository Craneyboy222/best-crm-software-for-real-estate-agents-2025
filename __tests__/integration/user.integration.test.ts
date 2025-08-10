import request from 'supertest';
import app from '../src/app';
describe('User Integration Tests', () => {
  it('should fetch user details', async () => {
    const response = await request(app).get('/api/users/1');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('name');
  });
  it('should return 404 for non-existent user', async () => {
    const response = await request(app).get('/api/users/999');
    expect(response.status).toBe(404);
  });
});