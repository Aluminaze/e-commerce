import { cookies } from 'next/headers';

import { authApi } from '@/features/auth/api/auth.api';
import { getOrStartRefresh, TokenPair } from '@/shared/auth/single-flight';
import { BASE_URL } from '@/shared/contants/backend';
import { ApiError, AuthError } from '@/shared/types/errors';

import {
	ACCESS_TOKEN_TTL,
	COOKIE_NAME,
	REFRESH_TOKEN_TTL
} from '../contants/cookies';

const NO_AUTH_PATHS = ['/auth/login', '/auth/refresh'];

async function doRefresh(refreshToken: string): Promise<TokenPair> {
	try {
		const data = await authApi.refresh(refreshToken);
		return data;
	} catch {
		throw new AuthError('Token refresh failed');
	}
}

export async function authFetchJson<T>(
	path: string,
	options: RequestInit = {}
): Promise<T> {
	const cookieStore = await cookies();
	const accessToken = cookieStore.get(COOKIE_NAME.accessToken)?.value;
	const refreshToken = cookieStore.get(COOKIE_NAME.refreshToken)?.value;
	const sessionId = cookieStore.get(COOKIE_NAME.sessionId)?.value;

	const needsBearer =
		path.startsWith('/auth') && !NO_AUTH_PATHS.some((p) => path.startsWith(p));

	const headers: Record<string, string> = {
		'Content-Type': 'application/json',
		...(options.headers as Record<string, string> | undefined)
	};

	if (needsBearer && accessToken) {
		headers['Authorization'] = `Bearer ${accessToken}`;
	}

	const url = `${BASE_URL}${path}`;
	const res = await fetch(url, { ...options, headers });

	if (res.status === 401 && refreshToken && sessionId) {
		let newTokens: TokenPair;

		try {
			newTokens = await getOrStartRefresh(sessionId, () =>
				doRefresh(refreshToken)
			);
		} catch {
			cookieStore.delete(COOKIE_NAME.accessToken);
			cookieStore.delete(COOKIE_NAME.refreshToken);
			cookieStore.delete(COOKIE_NAME.sessionId);

			throw new AuthError('Session expired. Please log in again.');
		}

		const opts = {
			httpOnly: true,
			sameSite: 'lax' as const,
			secure: process.env.NODE_ENV === 'production',
			path: '/'
		};

		try {
			cookieStore.set(COOKIE_NAME.accessToken, newTokens.accessToken, {
				...opts,
				maxAge: ACCESS_TOKEN_TTL
			});
			cookieStore.set(COOKIE_NAME.refreshToken, newTokens.refreshToken, {
				...opts,
				maxAge: REFRESH_TOKEN_TTL
			});
		} catch {}

		const retryHeaders = {
			...headers,
			Authorization: `Bearer ${newTokens.accessToken}`
		};
		const retryRes = await fetch(`${BASE_URL}${path}`, {
			...options,
			headers: retryHeaders
		});

		if (!retryRes.ok) {
			const errorData = await retryRes.json().catch(() => ({}));
			throw new ApiError(
				retryRes.status,
				(errorData as { message?: string }).message ??
					`Request failed: ${retryRes.status}`
			);
		}

		return retryRes.json() as Promise<T>;
	}

	if (!res.ok) {
		const errorData = await res.json().catch(() => ({}));
		throw new ApiError(
			res.status,
			(errorData as { message?: string }).message ??
				`Request failed: ${res.status}`
		);
	}

	return res.json() as Promise<T>;
}
