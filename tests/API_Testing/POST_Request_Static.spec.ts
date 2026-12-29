import {test, expect } from '@playwright/test';
import postAPIRequest from '../../test-data/api_request/POST_API_Request.json';

test.use({
    baseURL: process.env.BASE_API_URL,
})
test('Post API Request using Static file', async ({ request }) => {
    const postAPIResponse = await request.post('/booking', { data: postAPIRequest });
    
    const responseBody = await postAPIResponse.json();
    console.log('POST API Response: ' + JSON.stringify(responseBody, null, 2));

    expect(postAPIResponse.status()).toBe(200);
    expect(postAPIResponse.statusText()).toBe('OK');

    expect(responseBody.booking).toHaveProperty('firstname');
})