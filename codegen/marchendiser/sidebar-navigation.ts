import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

    await page.goto('https://qa.luminar.sazimlabs.com/dashboard');
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
    await page.getByRole('link', { name: 'Buyers' }).click();
    await page.goto('https://qa.luminar.sazimlabs.com/buyers');
    await expect(page.getByText('Merchandising')).toBeVisible();
    await page.getByRole('link', { name: 'Work Orders' }).click();
    await page.goto('https://qa.luminar.sazimlabs.com/dashboard/purchase-orders');
    await expect(page.getByText('Management')).toBeVisible();
    await page.getByRole('link', { name: 'Teams' }).click();
    await page.goto('https://qa.luminar.sazimlabs.com/dashboard/manage-teams');
    await expect(page.getByText('Inventory').first()).toBeVisible();
    await page.getByRole('link', { name: 'Suppliers' }).click();
    await page.goto('https://qa.luminar.sazimlabs.com/dashboard/suppliers');
    await expect(page.getByText('Production', { exact: true })).toBeVisible();
    await page.getByRole('link', { name: 'Factory Status' }).click();
    await page.goto('https://qa.luminar.sazimlabs.com/dashboard/factory-status');
    await page.getByRole('link', { name: 'Master Production Plan' }).click();
    await page.goto('https://qa.luminar.sazimlabs.com/dashboard/master-production-plans');
});
