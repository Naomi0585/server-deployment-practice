'use strict';

const supertest = require('supertest');
const app = require('../server');

const request = supertest(app);

describe('Web Server', () => {

  test('responds to the root route', async () => {
    const response = await request.get('/');

    expect(response.status).toEqual(200);
    expect(response.text).toEqual('Hello World');
  });

});