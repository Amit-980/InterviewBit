import { test, expect } from '@playwright/test';

test.describe('Wissen UI Validation', () => {
  
test('Hover all menus', async ({ page }) => {

   await page.goto('https://www.wissen.com/');

  const industries = page.getByRole('button', { name: 'Industries' });
  await page.mouse.move(0, 0);
  await industries.hover();
  await page.waitForTimeout(2000);

  const services = page.getByRole('button', { name: 'Services' });
  await page.mouse.move(0, 0);
  await services.hover();
  await page.waitForTimeout(2000);

  const products = page.getByRole('button', { name: 'Products' });
  await page.mouse.move(0, 0);
  await products.hover();
  await page.waitForTimeout(2000);

  const insights = page.getByRole('button', { name: 'Insights' });
  await page.mouse.move(0, 0);
  await insights.hover();
  await page.waitForTimeout(2000);

  const careers = page.getByRole('button', { name: 'Careers' });
  await page.mouse.move(0, 0);
  await careers.hover();
  
   await page.waitForTimeout(2000);
   //await page.pause();

  const contactUs = page.getByRole('button', { name: 'Contact Us' });
  await page.mouse.move(0, 0);
  await contactUs.hover();
  await page.waitForTimeout(2000);

  const aboutUs = page.getByRole('button', { name: 'About Us' });
  await page.mouse.move(0, 0);
  await aboutUs.hover();
  await page.waitForTimeout(2000);
  await page.pause();
});


//=============================================================================================


 });

 