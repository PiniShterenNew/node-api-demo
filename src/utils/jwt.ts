import { sign, verify, JwtPayload, Secret, SignOptions } from 'jsonwebtoken';

const getSecret = (): Secret => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not defined');
  }
  return secret;
};

export const generateToken = (
  payload: object,
  expiresIn: SignOptions['expiresIn'] = '1h',
) => {
  return sign(payload, getSecret(), { expiresIn });
};

export const verifyToken = (token: string): JwtPayload | string => {
  return verify(token, getSecret());
};

