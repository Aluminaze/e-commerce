'use client';

import { FC, useTransition } from 'react';
import { toast } from 'sonner';

import { addToCartAction } from '@/features/cart/add/actions/add-to-cart-action';

import { Product } from '../model';

interface ProductCardProps {
	data: Product;
}

export const ProductCard: FC<ProductCardProps> = ({ data }) => {
	const [isPending, startTransition] = useTransition();

	async function handleAddToCart(productId: number) {
		startTransition(async () => {
			try {
				const result = await addToCartAction(productId);
				if (result.error) {
					toast.error(result.error);
				} else {
					toast.success('Added to cart!');
				}
			} catch (error) {
				if (error) {
					toast.error('Error while adding');
				}
			}
		});
	}

	return (
		<div className='rounded-xl border border-zinc-200 bg-white p-4 shadow-sm flex flex-col gap-3'>
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img
				src={data.thumbnail}
				alt={data.title}
				className='h-40 w-full rounded-lg object-cover'
			/>
			<div className='flex-1'>
				<h3 className='font-medium text-zinc-900 line-clamp-1'>{data.title}</h3>
				<p className='text-sm text-zinc-500 line-clamp-2 mt-1'>
					{data.description}
				</p>
				<div className='mt-2 flex items-center justify-between'>
					<span className='font-semibold text-zinc-800'>${data.price}</span>
					<span className='text-xs text-zinc-400'>
						★ {data.rating.toFixed(1)}
					</span>
				</div>
			</div>

			<button
				onClick={() => handleAddToCart(data.id)}
				disabled={isPending}
				className='w-full rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:opacity-50'
			>
				{isPending ? 'Adding…' : 'Add to cart'}
			</button>
		</div>
	);
};
