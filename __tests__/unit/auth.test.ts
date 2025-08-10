import { authenticateUser } from '../src/services/auth';
describe('Authentication Service', () => {
  it('should authenticate valid user credentials', () => {
    const result = authenticateUser('validUser', 'validPassword');
    expect(result).toBeTruthy();
  });
  it('should not authenticate invalid user credentials', () => {
    const result = authenticateUser('invalidUser', 'invalidPassword');
    expect(result).toBeFalsy();
  });
});