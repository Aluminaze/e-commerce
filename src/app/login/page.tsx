import { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import LoginForm from '@/features/auth/login/ui/login-form';
import { COOKIE_NAME } from '@/shared/contants/cookies';

export const metadata: Metadata = {
	title: 'Sign in'
};

export default async function Page() {
	const cookieStore = await cookies();

	if (cookieStore.get(COOKIE_NAME.refreshToken)?.value) {
		redirect('/dashboard');
	}

	return (
		<div className='flex min-h-screen items-center justify-center bg-zinc-50 px-4'>
			<div className='w-full max-w-sm flex flex-col gap-5 rounded-2xl bg-white p-8 shadow-md'>
				<h1 className='mb-2 text-2xl font-bold text-zinc-900'>Sign in</h1>

				<LoginForm />
			</div>
		</div>
	);
}
