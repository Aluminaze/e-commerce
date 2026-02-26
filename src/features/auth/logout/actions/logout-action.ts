'use server';

import { redirect } from 'next/navigation';

import { clearAuthCookies } from '@/shared/auth/cookies';

export async function logoutAction() {
	await clearAuthCookies();
	redirect('/login');
}
