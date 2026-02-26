import { Product } from '@/features/product/model';
import { authFetchJson } from '@/shared/api/client';

export interface ProductsResponseDto {
	products: Product[];
	total: number;
	skip: number;
	limit: number;
}

export async function getProducts({
	limit,
	skip
}: {
	limit: number;
	skip: number;
}): Promise<ProductsResponseDto> {
	const params = new URLSearchParams({
		limit: limit.toString(),
		skip: skip.toString()
	});
	const url = `/auth/products?${params}`;

	return authFetchJson<ProductsResponseDto>(url);
}
