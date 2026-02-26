import { addToCart } from './endpoints/add-to-cart.endpoint';
import { getCartByUser } from './endpoints/get-cart-by-user.endpoint';

export const cartApi = {
	getCartByUser,
	addToCart
} as const;
