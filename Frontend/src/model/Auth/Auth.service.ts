import axios from 'axios';
import { Auth, getCsrfTokenFromCookie } from './Auth.interface';

const getCsrfToken = getCsrfTokenFromCookie();
localStorage.setItem('cookie', getCsrfToken);


export class AuthService {
    private static URL:string = import.meta.env.VITE_BACKEND_URL;

    static async signUp( userData: { 
        name: string,
        username: string,
        email: string,
        password: string,
        confirmPassword: string,
    }): Promise<Auth> {
        const csrfToken = localStorage.getItem('cookie');
        const jwt = localStorage.getItem('token');
        const response = await axios.post<Auth>(`${this.URL}/api/v1/auth/signup`, userData, { 
            withCredentials: true,
            headers: {
                "X-CSRF-Token": csrfToken,
                "Authorization": `Bearer ${jwt}`,
            }});
        return response.data; 
    }

    static async login( userData: { 
        username: string,
        password: string,
    }): Promise<Auth> {
        const csrfToken = localStorage.getItem('cookie');
        const jwt = localStorage.getItem('token');
        const response = await axios.post<Auth>(`${this.URL}/api/v1/auth/login`, userData, { 
            withCredentials: true,
            headers: {
                "X-CSRF-Token": csrfToken,
                "Authorization": `Bearer ${jwt}`,
            }});
        return response.data; 
    }


}