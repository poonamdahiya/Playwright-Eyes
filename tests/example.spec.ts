import { expect, test } from '@applitools/eyes-playwright/fixture';

test('demo app login flow visual checks', async ({ page, eyes }) => {

  await page.goto('https://demo.applitools.com/'); //Navigate to the demo app


  // Capture a screenshot of the login page
  await eyes.check('Login page', {
    fully: true,
    matchLevel: 'Dynamic',
  });

  // Perform login actions using stable demo app selectors
  await page.locator('#username').fill('test_user');
  await page.locator('#password').fill('secret_pass');
  await page.locator('#log-in').click();

  //Functional assertion to verify that the URL contains 'app.html' after login
  await expect(page).toHaveURL(/.*app\.html/);

  // Capture a screenshot of the logged-in page
    await eyes.check('Logged in page', {
    fully: true,
    matchLevel: 'Dynamic',
  });
});
