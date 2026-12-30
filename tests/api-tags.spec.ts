import { test, expect } from '@playwright/test';

test('Get Test Tags', async ({ request }) => {
   // Send a GET request to the API
  const tagsResponse =await request.get('https://conduit-api.bondaracademy.com/api/tags')
  // Convert the response into JSON
  const tagsResponseJSON = await tagsResponse.json()
  // Verify the HTTP response status
  expect(tagsResponse.status()).toEqual(200)
  // Verify that the first tag is 'Test'
  expect(tagsResponseJSON.tags[0]).toEqual('Test')
  // Verify that the number of tags is less than or equal to 10
  expect(tagsResponseJSON.tags.length).toBeLessThanOrEqual(10)
  // Display the API response
  console.log(tagsResponseJSON)
});

test('Get All Articles', async ({request}) => {
  const articleResponse = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0')
  const articleResponseJSON = await articleResponse.json()

  expect(articleResponse.status()).toEqual(200)
  expect(articleResponseJSON.articles.length).toBeLessThanOrEqual(10)
  expect(articleResponseJSON.articlesCount).toEqual(10)
})

