import { randomInt } from 'crypto';

export const generateVerifyCode = (): string => {
  return randomInt(10000, 100000).toString();
};
export const generateResetCode = (): string => {
  return randomInt(10000, 100000).toString();
};
