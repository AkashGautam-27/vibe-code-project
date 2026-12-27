import jwt from 'jsonwebtoken';
import env from '../config/env.js';

export const COOKIE_NAME = 'token';

export function signToken(payload) {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
  });
}

export function verifyToken(token) {
  return jwt.verify(token, env.JWT_SECRET);
}

export function getCookieOptions() {
  const isProd = env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
}

export function setAuthCookie(res, token) {
  res.cookie(COOKIE_NAME, token, getCookieOptions());
}

export function clearAuthCookie(res) {
  const { maxAge, ...clearOpts } = getCookieOptions();
  res.clearCookie(COOKIE_NAME, clearOpts);
}
