import React, { useEffect, useState } from "react";
import { CartContext } from "./SeperateContext";
import { Data } from "../model/Cart/Cart.interface";
import { CartsService } from "../model/Cart/Cart.service";
import { toast } from "react-toastify";

// React Fast Refresh now works properly since the main component files only export React components.

const CartContextProvider:React.FC<{ children: React.ReactNode }>  = ({children}) => {

    const [adding, setAdding ] = useState(false);
    const [state, setState] = useState<Data>({
        _id: ' ',
        items: [],
        user: ' ',
        taxPrice: 0,
        totalPrice: 0,
    });

    const cartCount = state.items?.length;

    // fetch to products list
    const getCartItems = () => {
        CartsService.getCarts().then( (res) => {
            setState(res.data);
            }).catch( (err) => {
                console.error(err.message);
        })
    };
    
    useEffect(() => {
        getCartItems();
    }, []);

    // adding to cart list
    const handleAddToCart = async (productId: string) => {
        setAdding(true);
        try {
            await CartsService.addProductToCart( productId );
            toast.success("Product added to cart successfully!");
            getCartItems();
        } catch (err) {
            toast.error(`you can't perform this action before you login!!`);
            console.log(err);
        }
        setAdding(false);
    };

    // updating quantity in cart list
    const handlerChange = (e: React.ChangeEvent<HTMLInputElement>, itemId: string) => {
        const newQuantity = Number(e.target.value);
        setState(prevState => ({
            ...prevState,  // Keep other state values
            items: prevState.items?.map(item =>
                item._id === itemId ? { ...item, quantity: newQuantity } : item
            ),
        }));
    };

    const handleUpdateQuantity = async (itemId: string, quantity: number) => {
    try {
        await CartsService.updateCart(itemId, quantity);
        toast.success("Product quantity updated successfully!");
        getCartItems();
        } catch (err) {
        toast.error(`An error occurred while updating quantity! , ${err}`);
        }
    };

    // deleting from cart list
    const handleremoveFromCart = async (itemId: string) => {
        try {
            await CartsService.removeFromCart(itemId);
            getCartItems();
        } catch (err) {
            toast.error(`An error occurred while adding to cart! , ${err}`);
        }
    };  


    return(
        <CartContext.Provider value={{...state, cartCount, handleAddToCart, handleremoveFromCart, getCartItems, handlerChange, handleUpdateQuantity,  adding}}>
            {children}
        </CartContext.Provider>
    )
}

export default CartContextProvider;








   // const increaseCartCount = async (productId: string) => {
    //     const isProductInCart = state.items?.some(item => item.product._id === productId);
    //     if (!isProductInCart) {
    //         try {
    //             await CartsService.addProductToCart(productId); 
    //             getCartItems(); 
    //         } catch (err) {
    //             console.error("Error adding product:", err);
    //         }
    //     }
    // };

    // const decreaseCartCount = async (productId: string) => {
    //     const updatedItems = state.items?.filter(item => item.product._id !== productId);
    //     setState(prevState => ({ ...prevState, items: updatedItems }));
    // };