import { BASE_URL } from '@/shared/contants/backend';

export type RefreshResponseDto = {
	accessToken: string;
	refreshToken: string;
};

export async function refresh(
	refreshToken: string
): Promise<RefreshResponseDto> {
	return await fetch(`${BASE_URL}/auth/refresh`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ refreshToken, expiresInMins: 60 })
	}).then((resp) => resp.json());
}
