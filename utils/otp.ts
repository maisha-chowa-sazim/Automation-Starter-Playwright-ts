import * as otpauth from 'otpauth';

export function generateOTP(secretKey: string): string {
    const totp = new otpauth.TOTP({

        algorithm: 'SHA1',
        digits: 6,
        period: 30,
        secret: secretKey,
    });
    const otpvalue = totp.generate();
    return otpvalue;
}