import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';

import { authApi } from '@/features/auth/api/auth.api';
import { cartApi } from '@/features/cart/api/cart.api';
import { CartViewer } from '@/features/cart/ui/cart-viewer';
import { ProductsViewer } from '@/features/product/ui/products-viewer';

export const metadata: Metadata = {
	title: 'Dashboard'
};

export default async function Page() {
	const user = await authApi.me();
	if (!user) {
		redirect('/login');
	}
	const { carts } = await cartApi.getCartByUser({ userId: user.id });

	return (
		<>
			<section>
				<h2 className='mb-4 text-xl font-semibold text-zinc-900'>Your Cart</h2>

				<CartViewer data={carts} />
			</section>

			<section>
				<Suspense
					fallback={
						<div className='w-full'>
							<div className='w-full h-220 animate-pulse rounded-md bg-zinc-200/80' />
						</div>
					}
				>
					<ProductsViewer />
				</Suspense>
			</section>
		</>
	);
}
