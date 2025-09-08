import supertest from 'supertest';
import app from '../index';

const request = supertest(app);

describe('Testing Routes: ', (): void => {
    it('Testing /images-processing/resize', async () => {
        const response: supertest.Response = await request
            .get('/images-processing/resize')
            .query({ name: 'fjord', width: '300', height: '400', test: true });

        // console.log(response)
        expect(response.status).toEqual(200);
    });
});
