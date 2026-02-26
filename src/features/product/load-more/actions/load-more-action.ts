'use server';
import { redirect } from 'next/navigation';

import type { Product } from '@/features/product/model';
import { ApiError, AuthError } from '@/shared/types/errors';

import { productApi } from '../../api/product.api';

export interface LoadMoreResult {
	products: Product[];
	total: number;
	error?: string;
}

export async function loadMoreAction(skip: number): Promise<LoadMoreResult> {
	try {
		const { products, total } = await productApi.getProducts({
			limit: 5,
			skip
		});

		return { products, total };
	} catch (err) {
		if (err instanceof AuthError) {
			redirect('/login');
		}
		if (err instanceof ApiError) {
			return { products: [], total: 0, error: err.message };
		}
		return { products: [], total: 0, error: 'Failed to load products.' };
	}
}
