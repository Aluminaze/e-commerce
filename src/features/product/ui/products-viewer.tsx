import { ProductsList } from '@/features/product/ui/products-list';

import { productApi } from '../api/product.api';

export const ProductsViewer = async () => {
	const { products, total } = await productApi.getProducts({
		limit: 5,
		skip: 0
	});

	return (
		<div className='w-full flex flex-col'>
			<h2 className='text-xl font-semibold mb-4'>Products</h2>
			<ProductsList initialProducts={products} initialTotal={total} />
		</div>
	);
};
