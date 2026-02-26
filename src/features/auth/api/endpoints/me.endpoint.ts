import { User } from '@/features/user/model';
import { authFetchJson } from '@/shared/api/client';

export async function me(): Promise<User> {
	return await authFetchJson<User>('/auth/me');
}
