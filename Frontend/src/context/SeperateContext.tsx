import { createContext } from "react";
import { DataEntity } from "../model/Products/Products.interface";
import { Data } from "../model/Cart/Cart.interface";

// React Fast Refresh now works properly since the main component files only export React components.
// Better code organization—context and provider logic are in separate files 
// get products  
interface IState {
    loading: boolean,
    products: DataEntity[],
    errorMsg: string | null
}
export const ShopContext = createContext<IState>({
    loading: false,
    products: [] as DataEntity[],
    errorMsg: " "
});

// inhabit from Data
interface CartContextType extends Data {
    cartCount?: number;
    adding: boolean;
    handleAddToCart: (productId: string) => void;
    handleremoveFromCart: (itemId: string) => void;
    getCartItems: () => void;
    handlerChange: (e: React.ChangeEvent<HTMLInputElement> ,itemId: string) => void;
    handleUpdateQuantity: (itemId: string, quantity: number) => void;
}


// get cart
export const CartContext = createContext<CartContextType>({
    _id: ' ',
    items: [],
    user: ' ',
    taxPrice: 0,
    totalPrice: 0,
    cartCount: 0,
    adding: false,
    handleAddToCart: () => {},
    handleremoveFromCart: () => {},
    getCartItems: () => {},
    handlerChange: () => {},
    handleUpdateQuantity: () => {}
});

// export const CartContext = createContext<Data>({
//     _id: ' ',
//     items: [],
//     user: ' ',
//     taxPrice: 0,
//     totalPrice: 0,
// });

