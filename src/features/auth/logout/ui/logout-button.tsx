import { logoutAction } from '@/features/auth/logout/actions/logout-action';

export const LogoutButton = () => {
	return (
		<form action={logoutAction}>
			<button
				type='submit'
				className='rounded-lg border border-zinc-300 px-4 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100'
			>
				Logout
			</button>
		</form>
	);
};
