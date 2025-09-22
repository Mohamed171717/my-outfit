import axios from 'axios';
import { DataEntity, Pagination } from './Products.interface';

export interface ApiResponse {
    data: DataEntity[]; 
    pagination: Pagination; 
}

export class ProductsService {
    private static URL:string = import.meta.env.VITE_BACKEND_URL
    static async getProducts( search:string = '', page:number = 1): Promise<ApiResponse> {
        const response = await axios.get<ApiResponse>(`${this.URL}/api/v1/products`, { params: { search, page, }});
        return response.data; 
    }

    static async getFilterProducts( search:string = '', page:number = 1, category: string = ''): Promise<ApiResponse> {
        const response = await axios.get<ApiResponse>(`${this.URL}/api/v1/products`, { params: { search, page, category }});
        return response.data; 
    }
};

