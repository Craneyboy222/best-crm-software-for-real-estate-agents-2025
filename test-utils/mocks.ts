import nock from 'nock';

nock('http://localhost:3000')
  .persist()
  .get('/api/users')
  .reply(200, [{ id: 1, name: 'Mock User', email: 'mock@example.com', role: 'admin' }]);