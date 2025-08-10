import { test, expect } from '@playwright/test';

const newUser = {
  name: 'New User',
  email: 'newuser@example.com',
  role: 'sales'
};

test.describe('User Management Tests', () => {
  test('should create a new user', async ({ request }) => {
    const response = await request.post('/api/users', { data: newUser });
    expect(response.ok()).toBeTruthy();
    const user = await response.json();
    expect(user.email).toBe(newUser.email);
  });

  test('should retrieve users', async ({ request }) => {
    const response = await request.get('/api/users');
    expect(response.ok()).toBeTruthy();
    const users = await response.json();
    expect(users).toContainEqual(expect.objectContaining({ email: newUser.email }));
  });
});