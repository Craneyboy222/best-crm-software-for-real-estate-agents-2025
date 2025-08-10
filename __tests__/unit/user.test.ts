import { getUserById } from '../src/services/user';
describe('User Service', () => {
  it('should return user data by ID', () => {
    const user = getUserById(1);
    expect(user).toMatchObject({ id: 1, name: 'John Doe' });
  });
  it('should return null for non-existent user', () => {
    const user = getUserById(999);
    expect(user).toBeNull();
  });
});