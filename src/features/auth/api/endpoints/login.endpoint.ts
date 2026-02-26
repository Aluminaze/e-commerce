'use server';
import { User } from '@/features/user/model';
import { authFetchJson } from '@/shared/api/client';

export interface LoginResponseDto extends User {
	accessToken: string;
	refreshToken: string;
}

export async function login(
	username: string,
	password: string
): Promise<LoginResponseDto> {
	return await authFetchJson<LoginResponseDto>('/auth/login', {
		method: 'POST',
		body: JSON.stringify({ username, password, expiresInMins: 60 })
	});
}
