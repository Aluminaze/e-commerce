import { FC, PropsWithChildren } from 'react';

import { LogoutButton } from '@/features/auth/logout/ui/logout-button';
import { UserInfo } from '@/features/user/ui/user-info';
import { Header } from '@/shared/ui/header';

const Layout: FC<PropsWithChildren> = ({ children }) => {
	return (
		<>
			<Header>
				<div className='mx-auto flex max-w-6xl items-center justify-between px-6 py-4'>
					<UserInfo />

					<LogoutButton />
				</div>
			</Header>

			<main className='mx-auto max-w-6xl px-6 py-8 space-y-8'>{children}</main>
		</>
	);
};

export default Layout;
