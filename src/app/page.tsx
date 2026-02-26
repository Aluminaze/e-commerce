import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { COOKIE_NAME } from '@/shared/contants/cookies';

export default async function RootPage() {
	const cookieStore = await cookies();
	const refreshToken = cookieStore.get(COOKIE_NAME.refreshToken)?.value;

	if (refreshToken) {
		redirect('/dashboard');
	} else {
		redirect('/login');
	}
}
