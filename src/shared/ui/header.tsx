import { FC, PropsWithChildren } from 'react';

export const Header: FC<PropsWithChildren> = ({ children }) => {
	return (
		<header className='w-full border-b border-zinc-200 bg-white'>
			{children}
		</header>
	);
};
