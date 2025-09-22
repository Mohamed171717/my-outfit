
export interface Profile {
    data: User;
}

export interface User {
    _id: string;
    name: string;
    username: string;
    email: string;
    role: string;
    image: string,
    active: boolean;
    hasPassword: boolean;
    address?: Address;
}

export interface Address {
    street: string;
    city: string;
    state: string;
    zipCode: string;
}

