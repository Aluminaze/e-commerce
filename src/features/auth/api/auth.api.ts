import { login } from './endpoints/login.endpoint';
import { me } from './endpoints/me.endpoint';
import { refresh } from './endpoints/refresh.endpoint';

export const authApi = {
	login,
	me,
	refresh
} as const;
