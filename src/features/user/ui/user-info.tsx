import { authApi } from '@/features/auth/api/auth.api';

import { User } from '../model';

export const UserInfo = async () => {
	const user: User = await authApi.me();

	if (!user) {
		return undefined;
	}

	return (
		<div className='flex items-center gap-3'>
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img
				src={user.image}
				alt={user.firstName}
				className='h-9 w-9 rounded-full object-cover'
			/>
			<div>
				<p className='font-semibold text-zinc-900'>
					{user.firstName} {user.lastName}
				</p>
				<p className='text-xs text-zinc-500'>{user.email}</p>
			</div>
		</div>
	);
};
