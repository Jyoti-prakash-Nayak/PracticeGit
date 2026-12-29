
import { test, expect } from '@playwright/test';

test('Verify Payment Locators', async ({ page }) => {

    await page.goto('https://www.automationexercise.com/');

    await expect(page.getByText("Subscription")).toBeVisible();

    await expect(
    page.getByRole('heading', {
        name: 'Full-Fledged practice website for Automation Engineers'
    })
    ).toBeVisible();
    

    await  page.getByRole('link', {
       name: 'Signup / Login'
    }).click();

    await expect(page.getByRole('heading', {
        name: 'New User Signup!'
    })
    ).toBeVisible();


    await page.getByPlaceholder('Name').fill("karan");
   const signupForm = page.locator('form').filter({
    has: page.getByPlaceholder('Name')
  });

    await signupForm.getByPlaceholder('Email Address').fill('karan@gmail.com');
    

    
});
