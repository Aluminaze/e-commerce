'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { z } from 'zod';

import {
	ACCESS_TOKEN_TTL,
	COOKIE_NAME,
	REFRESH_TOKEN_TTL,
	SESSION_ID_TOKEN_TTL
} from '@/shared/contants/cookies';
import { ApiError } from '@/shared/types/errors';

import { authApi } from '../../api/auth.api';

export interface LoginState {
	error?: string;
}

const loginSchema = z.object({
	username: z.string().trim().min(1, 'Username is required'),
	password: z.string().min(1, 'Password is required')
});

export async function loginAction(
	_prevState: LoginState,
	formData: FormData
): Promise<LoginState> {
	const schemaParse = loginSchema.safeParse({
		username: formData.get('username'),
		password: formData.get('password')
	});

	if (!schemaParse.success) {
		const message = schemaParse.error.issues.map((i) => i.message).join('. ');
		return { error: message };
	}

	const { username, password } = schemaParse.data;

	let result;
	try {
		result = await authApi.login(username, password);
	} catch (err) {
		if (err instanceof ApiError) {
			return { error: err.message };
		}
		return { error: 'An unexpected error occurred. Please try again.' };
	}

	const cookieStore = await cookies();
	const sessionId = crypto.randomUUID();
	const cookieOpts = {
		httpOnly: true,
		sameSite: 'lax' as const,
		secure: process.env.NODE_ENV === 'production',
		path: '/'
	};

	cookieStore.set(COOKIE_NAME.accessToken, result.accessToken, {
		...cookieOpts,
		maxAge: ACCESS_TOKEN_TTL
	});
	cookieStore.set(COOKIE_NAME.refreshToken, result.refreshToken, {
		...cookieOpts,
		maxAge: REFRESH_TOKEN_TTL
	});
	cookieStore.set(COOKIE_NAME.sessionId, sessionId, {
		...cookieOpts,
		maxAge: SESSION_ID_TOKEN_TTL
	});

	redirect('/dashboard');
}
