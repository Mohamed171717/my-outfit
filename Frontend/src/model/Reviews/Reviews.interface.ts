import { Product } from "../Cart/Cart.interface";


export interface Reviews {
    _id: string;
    comment: string;
    rate: number;
    user: User;
    product: Product;
}

export interface User {
    _id: string;
    name: string;
    image: string;
}