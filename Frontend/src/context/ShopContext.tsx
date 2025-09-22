
import React, { useEffect, useState } from "react";
import { DataEntity } from "../model/Products/Products.interface";
import { ProductsService } from "../model/Products/Products.Service";
import { toast } from "react-toastify";
import { ShopContext } from "./SeperateContext";

interface IState {
    loading: boolean,
    products: DataEntity[],
    errorMsg: string | null
}

// React Fast Refresh now works properly since the main component files only export React components.

const ShopContextProvider:React.FC<{ children: React.ReactNode }>  = ({children}) => {

    const [state, setState] = useState<IState>({
        loading: true,
        products: [] as DataEntity[],
        errorMsg: " "
    });

    // fetch to products list
    useEffect(() => {
        setState( (state) => ({ ...state, loading: true }) );
        ProductsService.getProducts().then( (res) => {
            console.log(res.data);
            setState( (state) => ({ ...state, loading: false, products: res.data }) );
        }).catch( err => {
            setState( (state) => ({ ...state, loading: false, errorMsg: err.message }) );
            toast.error("Failed to fetch products");
        })
    }, []);

    return(
        <ShopContext.Provider value={{...state}}>
            {children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;






