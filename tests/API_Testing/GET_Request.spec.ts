import {test, expect } from '@playwright/test';
import postAPIRequest from '../../test-data/api_request/Dynamic_POST_API_Request.json';
import path from 'path';
import fs from 'fs';
import { formatAPIRequest } from '../../utils/APIHelper';

test.use({
    baseURL: process.env.BASE_API_URL,
})
test('Get API Request ', async ({ request }) => {

    const filePath=path.join(__dirname, '../../test-data/api_request/Dynamic_POST_API_Request.json');
    const jsonTemplate = fs.readFileSync(filePath, 'utf-8');

    const values = ['Jyoti', 'Nayak', 500];

    const PostAPiRequest = await formatAPIRequest(jsonTemplate, values);

    console.log(PostAPiRequest);

    
    const postAPIResponse = await request.post('/booking', { data: JSON.parse(PostAPiRequest) });
    
    const responseBody = await postAPIResponse.json();
    console.log('POST API Response: ' + JSON.stringify(responseBody, null, 2));

    expect(postAPIResponse.status()).toBe(200);
    expect(postAPIResponse.statusText()).toBe('OK');

    expect(responseBody.booking).toHaveProperty('firstname');


    //Get API
   const bookingId = responseBody.bookingid;
    console.log('Booking Id: ' + bookingId);

    const getAPIResponse = await request.get(`/booking/${bookingId}`);

    expect(getAPIResponse.status()).toBe(200);

     const getAPIJSONresponse = await getAPIResponse.json();
    console.log('Get API Response: ' + JSON.stringify(getAPIJSONresponse, null, 2));


    
})