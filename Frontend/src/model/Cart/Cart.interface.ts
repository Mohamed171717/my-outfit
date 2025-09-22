
export interface Cart {
    token: string;
    data: Data;
}

export interface Data {
    _id: string;
    items?: (ItemsEntity)[] | null;
    user: string;
    taxPrice: number;
    totalPrice: number;
}

export interface ItemsEntity {
    _id: string;
    product: Product;
    quantity: number;
    price: number;
}

export interface Product {
    _id: string;
    name: string;
    cover: string;
    // subCategory: Subcategory;
}

// export interface Subcategory {
//     _id: string;
//     name: string;
//     category: Category;
// }

// export interface Category {
//     _id: string;
//     name: string;
// }
