import { Cart } from '@/features/cart/model';
import { authFetchJson } from '@/shared/api/client';

type AddToCartPayloadDto = {
	userId: number;
	products: { id: number; quantity: number }[];
};

export async function addToCart(payload: AddToCartPayloadDto): Promise<Cart> {
	const url = '/auth/carts/add';
	const body = JSON.stringify(payload);

	return await authFetchJson<Cart>(url, {
		method: 'POST',
		body
	});
}
