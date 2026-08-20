import { test, expect } from '@playwright/test';
test('test', async ({ page }) => {

    await page.getByRole('link', { name: 'Buyers' }).click();
    await expect(page.getByText('Dashboard Buyers', { exact: true })).toBeVisible();
    await expect(page.locator('div').filter({ hasText: /^Buyers$/ }).first()).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Search buyers...' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Search buyers...' }).click();
    await page.getByRole('textbox', { name: 'Search buyers...' }).fill('Zara');
    // check search results for "Zara"
    await page.getByRole('textbox', { name: 'Search buyers...' }).click();
    await page.getByRole('textbox', { name: 'Search buyers...' }).fill('xy');
    await expect(page.locator('div').filter({ hasText: /^No Buyers match Search "xy", Status: Active Clear filters$/ }).nth(1)).toBeVisible();
    await page.getByRole('button', { name: 'Clear filters' }).click();
    await expect(page.locator('div').filter({ hasText: 'Filters Name Address Brands Orders Status Created At Created By Actions' }).nth(2)).toBeVisible();
    await page.getByRole('button', { name: 'Filters' }).click();
    await page.getByRole('combobox').filter({ hasText: 'Active' }).click();
    await page.getByRole('option', { name: 'Inactive' }).click();

    await page.getByRole('button', { name: 'Filters' }).click();
    await page.getByRole('button', { name: 'Clear all filters' }).click();

    await page.getByText('calvin klein').click();
    await page.goto('https://qa.luminar.sazimlabs.com/dashboard/buyers/bc7c6ea6-8908-46be-a5b2-6af7ce284d09');
    await expect(page.getByText('calvin klein Active')).toBeVisible();
    await expect(page.getByText('Address: Midtown Manhattan,')).toBeVisible();
    await expect(page.locator('div').filter({ hasText: /^Purchase Orders \(1\)$/ })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Create Purchase Order' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Search purchase orders...' })).toBeVisible();
    // from here
    await page.getByRole('textbox', { name: 'Search purchase orders...' }).click();
    await page.getByRole('textbox', { name: 'Search purchase orders...' }).fill('po-123');
    await page.getByRole('textbox', { name: 'Search purchase orders...' }).press('Enter');
    await expect(page.locator('div').filter({ hasText: /^No purchase orders match Search "po-123"Clear filters$/ }).nth(1)).toBeVisible();
    await page.getByRole('button', { name: 'Clear filters' }).click();
    await page.getByRole('button', { name: 'Filters' }).click();
    await page.getByRole('combobox').filter({ hasText: 'All Statuses' }).click();
    await page.getByText('Approved', { exact: true }).click();
    await page.getByRole('button', { name: 'Created Date' }).click();
    await page.getByRole('gridcell', { name: '18' }).click();
    await page.getByText('StatusesApprovedCreated').click();
    await expect(page.getByText('No purchase orders match Statuses: Approved, Created Date 2026-08-18')).toBeVisible();
    await page.getByRole('button', { name: 'Clear filters' }).click();
    await expect(page.getByRole('button', { name: 'PO Number' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Buyer' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Style' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Merchandiser' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Factory' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Factory' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Status' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Status' }).first()).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Created', exact: true })).toBeVisible();
    await expect(page.getByText('Actions')).toBeVisible();
    await page.getByRole('button').filter({ hasText: /^$/ }).nth(4).click();
    await page.getByRole('menuitem', { name: 'View Details' }).click();
    await page.goto('https://qa.luminar.sazimlabs.com/dashboard/buyers/bc7c6ea6-8908-46be-a5b2-6af7ce284d09/purchase-orders/45e42df8-bfe6-4b15-b05f-e83ea12c85f9');

    await expect(page.getByText('Dashboard calvin klein PO-2026-017', { exact: true })).toBeVisible();
    await expect(page.getByText('PO-2026-017 Draft Export Edit Submit for Approval')).toBeVisible();
    await page.getByRole('link', { name: 'calvin klein' }).click();
    await page.getByRole('button').filter({ hasText: /^$/ }).nth(4).click();
    await page.getByRole('menuitem', { name: 'Edit' }).click();
    await page.goto('https://qa.luminar.sazimlabs.com/dashboard/buyers/bc7c6ea6-8908-46be-a5b2-6af7ce284d09/purchase-orders/45e42df8-bfe6-4b15-b05f-e83ea12c85f9/edit');
    await expect(page.getByText('Toggle Sidebar Dashboard calvin')).toBeVisible();
    await expect(page.locator('div').filter({ hasText: 'Edit Purchase Order' }).nth(3)).toBeVisible();
    await page.getByRole('link', { name: 'calvin klein' }).click();
    await expect(page.getByRole('heading', { name: 'Assigned Teams:' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Team-test' })).toBeVisible();
    await expect(page.locator('div').filter({ hasText: /^Approved Reusable Items \(4\)$/ })).toBeVisible();
    await expect(page.locator('.bg-card.rounded-3xl').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Brands (1)' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Brand Name' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Description' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Status' }).nth(1)).toBeVisible();
    await page.getByRole('heading', { name: 'Points of Contact (1)' }).click();
    await expect(page.getByRole('columnheader', { name: 'Name', exact: true })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Title' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Email' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Phone' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Buyer Departments (1)' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Department Name' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Status' }).nth(2)).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Assigned Teams' })).toBeVisible();
});

