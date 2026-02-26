'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import { authApi } from '@/features/auth/api/auth.api';
import { ApiError, AuthError } from '@/shared/types/errors';

import { cartApi } from '../../api/cart.api';

export interface AddToCartResult {
	success?: boolean;
	error?: string;
}

export async function addToCartAction(
	productId: number
): Promise<AddToCartResult> {
	try {
		const user = await authApi.me();
		await cartApi.addToCart({
			userId: user.id,
			products: [{ id: productId, quantity: 1 }]
		});
		return { success: true };
	} catch (err) {
		if (err instanceof AuthError) {
			redirect('/login');
		}
		if (err instanceof ApiError) {
			return { error: err.message };
		}
		return { error: 'Failed to add product to cart.' };
	} finally {
		revalidatePath('/dashboard');
	}
}
