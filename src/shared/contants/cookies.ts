export const COOKIE_NAME = {
	refreshToken: 'refreshToken',
	accessToken: 'accessToken',
	sessionId: 'sessionId'
} as const;

export const ACCESS_TOKEN_TTL = 3 * 60;
export const REFRESH_TOKEN_TTL = 24 * 60;
export const SESSION_ID_TOKEN_TTL = 24 * 60;
