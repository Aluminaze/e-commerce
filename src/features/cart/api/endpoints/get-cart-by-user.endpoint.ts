import { Cart } from '@/features/cart/model';
import { User } from '@/features/user/model';
import { authFetchJson } from '@/shared/api/client';

export interface CartsResponseDto {
	carts: Cart[];
	total: number;
	skip: number;
	limit: number;
}

export async function getCartByUser({
	userId
}: {
	userId: User['id'];
}): Promise<CartsResponseDto> {
	const url = `/auth/carts/user/${userId}`;

	return await authFetchJson<CartsResponseDto>(url);
}
