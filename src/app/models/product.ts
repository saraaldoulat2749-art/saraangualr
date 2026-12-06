export interface Product {
    id: number;
    title: string;
    description: string;
    price: number;
    category: string;
    thumbnail: string;
    discountPercentage: number;
    stock: number;
    brand?: string;
    rating: number;
    images: string[];

}

export interface ProductsResponse {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
}

