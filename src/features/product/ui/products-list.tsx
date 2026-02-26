'use client';

import { FC, useState, useTransition } from 'react';
import { toast } from 'sonner';

import { loadMoreAction } from '@/features/product/load-more/actions/load-more-action';
import type { Product } from '@/features/product/model';

import { ProductCard } from './product-card';

interface ProductsListProps {
	initialProducts: Product[];
	initialTotal: number;
}

export const ProductsList: FC<ProductsListProps> = ({
	initialProducts,
	initialTotal
}) => {
	const [products, setProducts] = useState<Product[]>(initialProducts);
	const [total, setTotal] = useState(initialTotal);
	const [isPending, startTransition] = useTransition();

	const hasMore = products.length < total;

	async function handleLoadMore() {
		startTransition(async () => {
			try {
				const result = await loadMoreAction(products.length);

				setProducts((prev) => [...prev, ...result.products]);
				setTotal(result.total);
			} catch (error) {
				if (error) {
					toast.error('Error loading products');
				}
			}
		});
	}

	return (
		<>
			<ul className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
				{products.map((product) => (
					<li key={product.id}>
						<ProductCard data={product}></ProductCard>
					</li>
				))}
			</ul>

			{hasMore && (
				<div className='mt-6 flex justify-center'>
					<button
						onClick={handleLoadMore}
						disabled={isPending}
						className='rounded-lg border border-zinc-300 px-6 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-50'
					>
						{isPending ? 'Loading…' : 'Load more'}
					</button>
				</div>
			)}
		</>
	);
};
