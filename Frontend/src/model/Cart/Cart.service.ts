import axios from 'axios';
import { Cart } from "./Cart.interface";




export class CartsService {
    private static URL:string = import.meta.env.VITE_BACKEND_URL
    static async getCarts(): Promise<Cart> {
        const csrfToken = localStorage.getItem("cookie");
        const jwt = localStorage.getItem("token");
        const response = await axios.get<Cart>(`${this.URL}/api/v1/carts`, 
            { withCredentials: true, headers: { 'X-CSRF-Token': csrfToken, "Authorization": `Bearer ${jwt}` }});
        return response.data;
    }

    static async addProductToCart(productId: string | undefined): Promise<Cart> {
        const csrfToken = localStorage.getItem("cookie");
        const jwt = localStorage.getItem("token");
        const response = await axios.post<Cart>(`${this.URL}/api/v1/carts`, { product: productId }, 
            { withCredentials: true, headers: { "X-CSRF-Token": csrfToken, "Authorization": `Bearer ${jwt}` }});
        return response.data;
    }

    static async updateCart( itemId: string, quantity: number): Promise<Cart> {
        const csrfToken = localStorage.getItem("cookie");
        const jwt = localStorage.getItem("token");
        const response = await axios.put<Cart>(`${this.URL}/api/v1/carts/${itemId}`, { quantity },
            { withCredentials: true, headers: { "X-CSRF-Token": csrfToken, "Authorization": `Bearer ${jwt}` }});
        return response.data;
    }

    static async removeFromCart(itemId: string): Promise<Cart> {
        const csrfToken = localStorage.getItem("cookie");
        const jwt = localStorage.getItem("token");
        const response = await axios.delete<Cart>(`${this.URL}/api/v1/carts/${itemId}`,
            { withCredentials: true, headers: { "X-CSRF-Token": csrfToken, "Authorization": `Bearer ${jwt}` }});
        return response.data;
    }

    static async clearCart(): Promise<void> {
        const csrfToken = localStorage.getItem("cookie");
        const jwt = localStorage.getItem("token");
        await axios.delete(`${this.URL}/api/v1/carts`,
            { withCredentials: true, headers: { "X-CSRF-Token": csrfToken, "Authorization": `Bearer ${jwt}` }});
    }

}