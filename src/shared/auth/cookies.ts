import { cookies } from 'next/headers';

import {
	ACCESS_TOKEN_TTL,
	COOKIE_NAME,
	REFRESH_TOKEN_TTL,
	SESSION_ID_TOKEN_TTL
} from '../contants/cookies';

export interface AuthCookies {
	accessToken?: string;
	refreshToken?: string;
	sessionId?: string;
}

const COOKIE_OPTS = {
	httpOnly: true,
	sameSite: 'lax' as const,
	secure: process.env.NODE_ENV === 'production',
	path: '/'
};

export async function getAuthCookies(): Promise<AuthCookies> {
	const cookieStore = await cookies();
	return {
		accessToken: cookieStore.get(COOKIE_NAME.accessToken)?.value,
		refreshToken: cookieStore.get(COOKIE_NAME.refreshToken)?.value,
		sessionId: cookieStore.get(COOKIE_NAME.sessionId)?.value
	};
}

export async function setAuthCookies(tokens: {
	accessToken: string;
	refreshToken: string;
	sessionId: string;
}) {
	const cookieStore = await cookies();
	cookieStore.set(COOKIE_NAME.accessToken, tokens.accessToken, {
		...COOKIE_OPTS,
		maxAge: ACCESS_TOKEN_TTL
	});
	cookieStore.set(COOKIE_NAME.refreshToken, tokens.refreshToken, {
		...COOKIE_OPTS,
		maxAge: REFRESH_TOKEN_TTL
	});
	cookieStore.set(COOKIE_NAME.sessionId, tokens.sessionId, {
		...COOKIE_OPTS,
		maxAge: SESSION_ID_TOKEN_TTL
	});
}

export async function clearAuthCookies() {
	const cookieStore = await cookies();
	cookieStore.delete(COOKIE_NAME.accessToken);
	cookieStore.delete(COOKIE_NAME.refreshToken);
	cookieStore.delete(COOKIE_NAME.sessionId);
}
