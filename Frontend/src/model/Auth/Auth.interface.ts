
// get token from cookie
export const getCsrfTokenFromCookie = (): string  => {
    const match = document.cookie.match(/cookie=([^;]+)/);
    return match ? match[1] : '';
};


export interface Auth {
    token: string;
    data: {
        _id: string;
        name: string;
        username: string;
        email: string;
        role: string;
        hasPassword: boolean;
        active: boolean;
        image?: string;
    }
}