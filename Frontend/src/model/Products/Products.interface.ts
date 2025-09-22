
export interface Products {
    pagination: Pagination;
    length: number;
    data?: (DataEntity)[] | null;
}

export interface Pagination {
    curruntPage: number;
    limit: number;
    totalPages: number;
    next: number;
}

export interface DataEntity {
    _id: string;
    name: string;
    description: string;
    category: string;
    subcategory?: Subcategory | null;
    price: number;
    quantity: number;
    sold: number;
    rateAvg: number;
    rating: number;
    createdAt: string;
    updatedAt: string;
    cover?: string | null ;
    images?: (string)[] | null;
}

export interface Subcategory {
    _id: string;
    name: string;
    category: Category;
}

export interface Category {
    _id: string;
    name: string;
}

