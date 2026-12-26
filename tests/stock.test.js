
const request = require('supertest');
const app = require('../server');

describe('Stock API Tests', () => {

    test('Valid stock calculation', async () => {
        const response = await request(app)
            .post('/stock')
            .send({ quantity: 100, sold: 30 });

        expect(response.statusCode).toBe(200);
        expect(response.body.remainingStock).toBe(999);
    });

    test('Invalid stock calculation', async () => {
        const response = await request(app)
            .post('/stock')
            .send({ quantity: 50, sold: 70 });

        expect(response.statusCode).toBe(400);
        expect(response.body.error).toBe('Invalid stock input');
    });

});
