import { test, expect } from '@playwright/test';

test('Get Test Tags', async ({ request }) => {
   // Send a GET request to the API
  const tagsResponse =await request.get('https://conduit-api.bondaracademy.com/api/tags')
  // Convert the response into JSON
  const tagsResponseJSON = await tagsResponse.json()
  // Verify the HTTP response status
  expect(tagsResponse.status()).toEqual(200)
  // Display the API response
  console.log(tagsResponseJSON)
});


