const request = require('supertest');

jest.mock('../src/models/Book', () => ({
  find: jest.fn()
}));

const Book = require('../src/models/Book');
const app = require('../server');

describe('Library API unit tests', () => {
  test('GET /api/books returns status 200', async () => {
    const bookList = [
      {
        _id: '1',
        title: 'Clean Code',
        author: 'Robert C. Martin',
        quantity: 2,
        borrowedCount: 0
      }
    ];

    Book.find.mockReturnValue({
      sort: jest.fn().mockResolvedValue(bookList)
    });

    const response = await request(app).get('/api/books');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(bookList);
  });

  test('POST /api/auth/login with wrong credentials returns 401', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ username: 'wrong', password: 'wrong' });

    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty('message', 'Invalid credentials');
  });

  test('POST /api/books without auth returns 401 or 403', async () => {
    const response = await request(app)
      .post('/api/books')
      .send({
        title: 'New Book',
        author: 'Author',
        quantity: 1
      });

    expect([401, 403]).toContain(response.status);
  });
});