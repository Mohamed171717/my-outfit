import React, { useEffect, useState } from "react";
import { ProfileService } from "../model/Profile/Profile.Service";
import { User } from "../model/Profile/Profile.interface";
import Title from "../components/Title";
import xMark from '../assets/xmark-solid.svg';
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { ReviewsService } from "../model/Reviews/Reviews.service";


const Profile:React.FC = () => {

    const navigate = useNavigate();
    const [isPopupOpenEdit, setIsPopupOpenEdit] = useState(false);
    const [isPopupOpenPassword, setIsPopupOpenPassword] = useState(false);
    const [isPopupOpenDelete, setIsPopupOpenDelete] = useState(false);
    const [name, setName] = useState('');
    const [image, setImage] = useState('');
    const [currentPassword, setCurrentPassword] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const passwordData = {
        currentPassword: '',
        password: '',
        confirmPassword: '',
    };
    const [profile, setProfile ] = useState<User>({
        _id: '',
        name: '',
        username: '',
        role: '',
        image: '',
        hasPassword: true,
        email: '',
        active: true,
    });

    // Fetch profile data from the API
    const getProfile = () => {
        ProfileService.getProfile().then( (response) => {
            try {
                setProfile(response.data);
                console.log(response.data);
            } catch (err) {
                console.error(err);
                toast.error("Failed to fetch profile");
            }
        } )
    }

    useEffect(() => {
        getProfile();
    },[]);

    // Handle setting the profile for editing
    const handleEditClick = (profile: { name: string; image: string }) => {
        setIsPopupOpenEdit(true);
        setName(profile.name);
        setImage(profile.image);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files![0];
        if (file) {
            setImage(URL.createObjectURL(file));
        }
    };

    const handleUpdate = async () => {
        try {
            await ProfileService.updateProfile({ name, image});
            setName('');
            setImage('');
            getProfile();
            toast.success('Profile updated successfully');
        } catch (error) {
            toast.error(`failed to update profile`);
            console.log(error);
        }
        setIsPopupOpenEdit(false);
    };

    // Handle setting the profile for changing password
    const handleChangeClick = (passwordData: { currentPassword: string, password: string, confirmPassword: string}) => {
        setIsPopupOpenPassword(true);
        setCurrentPassword(passwordData.currentPassword);
        setPassword(passwordData.password);
        setConfirmPassword(passwordData.confirmPassword);
    };

    const handleChangePassword = async () => {
        try {
            await ProfileService.changePassword({ currentPassword, password, confirmPassword});
            setCurrentPassword('');
            setPassword('');
            setConfirmPassword('');
            getProfile();
            toast.success('Password changed successfully');
        } catch (error) {
            toast.error(`failed to change password`);
            console.log(error);
            
        }
        setIsPopupOpenPassword(false);
    };

    // Handle deleting the profile
    const handleDeleteConfirm = async () => {
        try {
            await ReviewsService.deleteReviewsUser(profile._id);
            toast.success('Profile deleted successfully');
            navigate('/');
        } catch (error) {
            toast.error(`failed to delete profile`);
            console.log(error);
        }
        setIsPopupOpenDelete(false);
    };
    const handleDeleteClick = () => {
        setIsPopupOpenDelete(true);
    };

    const handleCancel = () => {
        setIsPopupOpenEdit(false);
        setIsPopupOpenPassword(false);
        setIsPopupOpenDelete(false);
    }
    
    return (
        <>
        <div className="my-3 w-[90%] mx-auto">
            <Title title1={'My'} title2={'Profile'} />
        </div>
        {profile ? <div className="max-w-lg my-10 mx-auto">
            <div className="flex gap-2">
                <div onClick={() => handleEditClick(profile)} className="w-fit my-4 ml-auto bg-gray-500 cursor-pointer shadow-lg rounded hover:bg-gray-700 p-2 space-y-4">
                    <button className="text-gray-200 cursor-pointer">Edit</button>
                </div>
                <div onClick={handleDeleteClick} className="p-2 w-[34px] my-4 cursor-pointer rounded bg-gray-500 hover:bg-red-800">
                    <img className="font-semibold gray-200 w-100 text-2xl" src={xMark} alt="delete" />
                </div>
                {/* Popup */}
                {isPopupOpenDelete && (
                    <div className="fixed top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.8)] flex justify-center items-center">
                        <div className="bg-gray-300 w-60 md:w-[35%] p-6 rounded shadow-lg">
                            <h2 className="text-lg mb-2 text-center font-bold text-gray-800">Are you sure you want to delete your profile?</h2>
                            <div className="flex flex-row gap-2">
                                <p onClick={handleDeleteConfirm} className="mt-4 w-20 text-center cursor-pointer px-4 py-2 bg-cyan-700 hover:bg-cyan-600 text-gray-200 rounded">
                                    Yes
                                </p>
                                {/* Close Button */}
                                <p onClick={handleCancel} className="mt-4 w-20 text-center cursor-pointer px-4 py-2 bg-rose-700 hover:bg-rose-600 text-gray-200 rounded">
                                    Cancel
                                </p>
                            </div>
                        </div>
                    </div>
                )}
                {isPopupOpenEdit && (
                    <div className="fixed top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.8)] flex justify-center items-center">
                        <div className="bg-gray-300 w-60 md:w-[35%] p-6 rounded shadow-lg">
                            <h2 className="text-lg mb-2 font-bold text-gray-800">Edit Profile</h2>
                            <div className="flex flex-col">
                                <label className="block text-gray-700 text-sm font-medium mx-1">Name:</label>
                                <input
                                    className="my-3 bg-gray-100 p-2 ml-1 rounded"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)} />
                                <label className="block text-gray-700 text-sm font-medium mx-1">Image:</label>
                                <input
                                    className="my-3 cursor-pointer bg-gray-100 p-2 ml-1 rounded"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange} />
                            </div>
                            <div className="flex flex-row gap-2">
                                <p onClick={handleUpdate} className="mt-4 w-20 text-center cursor-pointer px-4 py-2 bg-cyan-700 hover:bg-cyan-600 text-gray-200 rounded">
                                    Ok
                                </p>
                                {/* Close Button */}
                                <p onClick={handleCancel} className="mt-4 w-20 text-center cursor-pointer px-4 py-2 bg-rose-700 hover:bg-rose-600 text-gray-200 rounded">
                                    Cancel
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <div className=" bg-gray-700 shadow-lg rounded p-6 space-y-4">
                <div className="flex items-center space-x-4">
                    <img 
                        src={profile.image} 
                        alt={profile.name} 
                        className="w-16 h-16 rounded-full" 
                    />
                <div>
                    <h2 className="text-xl text-gray-200 font-semibold">{profile.name}</h2>
                </div>
                </div>
                <div className="text-white flex flex-col gap-2">
                    <p><strong className="text-gray-200 mr-1">Email:</strong> {profile.email}</p>
                    <p><strong className="text-gray-200 mr-1">Role:</strong> {profile.role}</p>
                    <p><strong className="text-gray-200 mr-1">Status:</strong> {profile.active ? "Active" : "Inactive"}</p>
                </div>
                {profile.address && (
                    <div className="text-gray-200 border-t pt-4">
                        <h3 className="text-lg text-gray-200 font-semibold">Address</h3>
                        <p>{profile.address.street}, {profile.address.city}</p>
                        <p>{profile.address.state}, {profile.address.zipCode}</p>
                    </div>
                )}
            </div>
            <div onClick={() => handleChangeClick(passwordData)} className="w-fit my-4 bg-gray-500 cursor-pointer shadow-lg rounded hover:bg-gray-700 p-4 space-y-4">
                <button className="text-gray-200 cursor-pointer">Change Password</button>
            </div>
            {/* Popup */}
            {isPopupOpenPassword && (
                <div className="fixed top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.8)] flex justify-center items-center">
                    <div className="bg-gray-300 w-60 md:w-[35%] p-6 rounded shadow-lg">
                        <h2 className="text-lg font-bold text-gray-800">Change Password</h2>
                        <div className="flex flex-col">
                            <input
                                className="my-3 bg-gray-100 p-2 ml-1 rounded"
                                type="password"
                                placeholder='Current Password'
                                onChange={(e) => setCurrentPassword(e.target.value)} />
                            <input
                                className="my-3 bg-gray-100 p-2 ml-1 rounded"
                                type="password"
                                placeholder='New Password'
                                onChange={(e) => setPassword(e.target.value)} />
                            <input
                                className="my-3 bg-gray-100 p-2 ml-1 rounded"
                                type="password"
                                placeholder='Confirm Password'
                                onChange={(e) => setConfirmPassword(e.target.value)} />
                        </div>
                        <div className="flex flex-row gap-2">
                            <p onClick={handleChangePassword} className="mt-4 w-20 text-center cursor-pointer px-4 py-2 bg-cyan-700 hover:bg-cyan-600 text-gray-200 rounded">
                                Ok
                            </p>
                            {/* Close Button */}
                            <p onClick={handleCancel} className="mt-4 w-20 text-center cursor-pointer px-4 py-2 bg-rose-700 hover:bg-rose-600 text-gray-200 rounded">
                                Cancel
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div> : <h2 className="text-2xl text-center font-semibold">You Don't Have An Account!!</h2>}
        </>
    )
}

export default Profile;