import request from 'supertest';
import { app } from '../src/app';

describe('auth', () => {
  it('rejects invalid login', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: 'no@no.com', password: 'x' });
    expect(res.status).toBe(401);
  });
});


