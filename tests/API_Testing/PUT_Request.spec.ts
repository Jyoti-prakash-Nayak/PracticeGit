
import { test, expect } from '@playwright/test';

test('PUT API Request', async ({ request }) => {

    // Step 1: Generate authentication token
    const authResponse = await request.post('/auth', {
        data: {
            username: 'admin',
            password: 'password123'
        }
    });

    expect(authResponse.status()).toBe(200);

    const authBody = await authResponse.json();
    const token = authBody.token;

    console.log('Token:', token);

    // Step 2: Booking ID
    const bookingId = 1;

    // Step 3: Updated request body
    const putAPIRequest = {
        firstname: 'Jyotikkk',
        lastname: 'Nayak',
        totalprice: 500,
        depositpaid: false,
        bookingdates: {
            checkin: '2026-12-15',
            checkout: '2026-12-20'
        },
        additionalneeds: 'Breakfast'
    };

    // Step 4: Send PUT request
    const putAPIResponse = await request.put(
        `/booking/${bookingId}`,
        {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': `token=${token}`
            },
            data: putAPIRequest
        }
    );

    // Step 5: Validate status
    expect(putAPIResponse.status()).toBe(200);

    expect(putAPIResponse.statusText()).toBe('OK');

    // Step 6: Get response body
    const responseBody = await putAPIResponse.json();

    console.log(
        'PUT API Response:',
        JSON.stringify(responseBody, null, 2)
    );

    // Step 7: Validate updated data
    expect(responseBody.firstname).toBe('Jyotikkk');
    expect(responseBody.lastname).toBe('Nayak');
    expect(responseBody.totalprice).toBe(500);
    expect(responseBody.depositpaid).toBe(false);

});
