import { test, expect } from '@playwright/test';
import { generateOTP } from '../utils/otp';
function requireEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
}

test('Login with Google SSO and OTP', async ({ page }) => {
    const googleUser = requireEnv('GOOGLE_USER');
    const googlePwd = requireEnv('GOOGLE_PWD');
    const secretKey2FA = requireEnv('SECRET_KEY_2FA');

    await page.goto('https://stg.core-platform.perle.ai/sign-in');

    await page.getByRole('button', { name: 'Continue Without' }).click();

    await page.getByRole('button', { name: 'Sign in with Google' }).click();
    await page.getByLabel('Email or phone').fill(googleUser);
    await page.getByRole('button', { name: 'Next' }).click();

    await page.getByLabel('Enter your password').fill(googlePwd);
    await page.getByRole('button', { name: 'Next' }).click();

    const otpInput = await page.locator('input[type="tel"]')
    const otp = await otpInput.fill(generateOTP(secretKey2FA));

    await page.getByRole('button', { name: 'Next' }).click();

    await expect(page).toHaveURL(/.*\/projects/, { timeout: 15000 });



});