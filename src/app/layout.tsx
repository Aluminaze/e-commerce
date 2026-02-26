import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { Toaster } from 'sonner';

import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });

export const metadata: Metadata = {
	title: 'E-Commerce App'
};

export default function RootLayout({
	children
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang='en'>
			<body className={`${geist.variable} font-sans antialiased`}>
				{children}
				<Toaster position='top-right' richColors />
			</body>
		</html>
	);
}
