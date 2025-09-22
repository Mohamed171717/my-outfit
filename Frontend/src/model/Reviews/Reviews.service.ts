import axios from "axios";
import { Reviews } from "./Reviews.interface";

export interface IReviews {
    loading: boolean;
    data: (Reviews)[];
    length: number;
}


export class ReviewsService {
    private static URL: string = import.meta.env.VITE_BACKEND_URL;

    static async getAllReviews(): Promise<IReviews> {
        const csrfToken = localStorage.getItem('cookie');
        const jwt = localStorage.getItem('token');
        const response = await axios.get<IReviews>(`${this.URL}/api/v1/reviews`, 
            { withCredentials: true, headers: { 'X-CSRF-Token': csrfToken, "Authorization": `Bearer ${jwt}`, }});
        return response.data;
    };

    static async createReview(productId: string, reviewData: { comment: string, rate: number}): Promise<IReviews> {
        const csrfToken = localStorage.getItem('cookie');
        const jwt = localStorage.getItem('token');
        const response = await axios.post<IReviews>(`${this.URL}/api/v1/products/${productId}/reviews`, reviewData, 
            { withCredentials: true, headers: { "X-CSRF-Token": csrfToken, "Authorization": `Bearer ${jwt}`, }});
        return response.data;
    };

    static async updateReview(editReviewId: string, reviewData: { comment: string, rate: number}): Promise<IReviews> {
        const csrfToken = localStorage.getItem('cookie');
        const jwt = localStorage.getItem('token');
        const response = await axios.put<IReviews>(`${this.URL}/api/v1/reviews/${editReviewId}`, reviewData, 
            { withCredentials: true, headers: { "X-CSRF-Token": csrfToken, "Authorization": `Bearer ${jwt}`, }});
        return response.data;
    };

    static async deleteReview(reviewId: string): Promise<void> {
        const csrfToken = localStorage.getItem("cookie");
        const jwt = localStorage.getItem('token');
        await axios.delete<Reviews>(`${this.URL}/api/v1/reviews/${reviewId}`,
            { withCredentials: true, headers: { "X-CSRF-Token": csrfToken, "Authorization": `Bearer ${jwt}`, }});
    };

    static async deleteReviewsUser(userId: string): Promise<void> {
        const csrfToken = localStorage.getItem("cookie");
        const jwt = localStorage.getItem('token');
        await axios.delete<Reviews>(`${this.URL}/api/v1/reviews/user/${userId}`,
            { withCredentials: true, headers: { "X-CSRF-Token": csrfToken, "Authorization": `Bearer ${jwt}`, }});
    };

}