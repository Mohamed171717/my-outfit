import axios from 'axios';
import { Profile } from './Profile.interface';


export class ProfileService {
    private static URL:string = import.meta.env.VITE_BACKEND_URL
    static async getProfile(): Promise<Profile> {
        const csrfToken = localStorage.getItem('cookie');
        const jwt = localStorage.getItem('token');
        const response = await axios.get<Profile>(`${this.URL}/api/v1/profile`, 
            { withCredentials: true, headers: { 'X-CSRF-Token': csrfToken, "Authorization": `Bearer ${jwt}`, }});
        return response.data; 
    }

    static async updateProfile(profileData: { name: string, image: string }): Promise<Profile> {
        const csrfToken = localStorage.getItem('cookie');
        const jwt = localStorage.getItem('token');
        const response = await axios.put<Profile>(`${this.URL}/api/v1/profile`, profileData,
            { withCredentials: true, headers: { 'X-CSRF-Token': csrfToken, "Authorization": `Bearer ${jwt}`, }});
        return response.data; 
    }

    static async changePassword( passwordData: { currentPassword: string, password: string, confirmPassword: string}): Promise<Profile> {
        const csrfToken = localStorage.getItem('cookie');
        const jwt = localStorage.getItem('token');
        const response = await axios.put<Profile>(`${this.URL}/api/v1/profile/change-password`, passwordData,
            { withCredentials: true, headers: { 'X-CSRF-Token': csrfToken, "Authorization": `Bearer ${jwt}`, }});
        return response.data; 
    }

    static async deleteProfile(): Promise<void> {
        const csrfToken = localStorage.getItem('cookie');
        const jwt = localStorage.getItem('token');
        await axios.delete<Profile>(`${this.URL}/api/v1/profile`,
            { withCredentials: true, headers: { 'X-CSRF-Token': csrfToken, "Authorization": `Bearer ${jwt}`, }});
    }

}