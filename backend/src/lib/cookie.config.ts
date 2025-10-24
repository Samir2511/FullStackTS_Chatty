import type { CookieOptions } from "express";

export const getRefreshTokenCookieOptions = (): CookieOptions => ({
    httpOnly: true,
    secure: process.env.NODE_ENV !== "development",
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
});