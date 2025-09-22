import React, { useEffect, useRef, useState } from "react"
import { IReviews, ReviewsService } from "../model/Reviews/Reviews.service";
import Title from "./Title";
import Dots from '../assets/ellipsis-vertical-solid.svg'
import { toast } from "react-toastify";
// import { useParams } from "react-router-dom";


interface ID {
    productId: string;
}

const Reviews:React.FC<ID> = ({productId}) => {


    const [openDotsId, setOpenDotsId] = useState<string | null>(null);
    const dropdownRefs = useRef<{[key: string]: HTMLDivElement | null}>({});
    const [comment, setComment] = useState("");
    const [rate, setRate] = useState(5);
    const [isPopupOpenEdit, setIsPopupOpenEdit] = useState(false);
    const [editReviewId, setEditReviewId] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [ reviews, setReviews ] = useState<IReviews>({
        loading: true,
        length: 0,
        data: [],
    });

    const getReviews = () => {
        try {
            setReviews((reviews) => ({ ...reviews, loading: true, length: 0}));
            ReviewsService.getAllReviews().then( (response) => {
                setReviews( (reviews) => ({ ...reviews, loading: response.loading, data: response.data, length: response.length}));
                console.log(response.data);
            })
        } catch {
            toast.error(`Failed to fetch reviews`);
        }
    };
    
    useEffect(() => {
        // dropdown dots
        function handleClickOutside(event: MouseEvent) {
            if ( openDotsId && dropdownRefs.current[openDotsId] && event.target instanceof Node) {
                if ( !dropdownRefs.current[openDotsId]?.contains(event.target)) {
                    setOpenDotsId(null);
                }
            }
        }
        // Add event listener
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    },[openDotsId])

    useEffect(() => {
        getReviews();
    },[])

    const handleCreateReview = async (productId: string) => {
        if (!comment.trim()) {
            toast.error("Invalid review data");
            return;
        }

        try {
            setLoading(true);
            await ReviewsService.createReview(productId, { comment, rate });
            setComment(""); // Clear input
            setRate(5);
            getReviews(); // Refresh the reviews list
        } catch {
            toast.error("You don't login or you have already a review!!");
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateReview = async () => {
        if(!editReviewId) {
            return;
        }
        try {
            setLoading(true);
            await ReviewsService.updateReview(editReviewId, { comment, rate });
            // Clear input
            setComment(""); 
            setRate(5);
            setEditReviewId(null);
            toast.success('Review updated successfully');
            setIsPopupOpenEdit(false);
            getReviews();
        } catch {
            toast.error('You can update your review only!!');
        } finally {
            setLoading(false);
        }
    };
    
    // Handle setting the review for editing
    const handleEditClick = (review: { _id: string; comment: string; rate: number }) => {
        setIsPopupOpenEdit(true);
        setEditReviewId(review._id);
        setComment(review.comment);
        setRate(review.rate);
    };
    
    const handleCancel = () => {
        setIsPopupOpenEdit(false);
    };
    
    const handleDeleteReview = async (reviewId: string) => {
        try {
            await ReviewsService.deleteReview(reviewId);
            getReviews();
            toast.success("Review deleted successfully");
        } catch {
            toast.error(`You can't delete this review`);
        }
    }

    // Toggle menu for the clicked review
    const toggleDotsMenu = (reviewId: string) => {
        setOpenDotsId(openDotsId === reviewId ? null : reviewId); 
    };

    return (
        <>
        <div className='flex mb-1'>
            <p className="border px-5 py-3 rounded text-sm bg-gray-700 text-gray-200">Reviews ({reviews.data.filter((reviews) => reviews.product._id == productId ).length})</p>
        </div>
        <div className="flex flex-col gap-4 shadow-md rounded border px-6 py-6 text-sm text-gray-500">
            <div className="my-5">
                <div className="text-xl font-medium text-center">
                    <Title title1={'Product'} title2={'Rates'} />
                </div>
                <div>
                    {reviews.data.filter((reviews) => reviews.product._id == productId ).length > 0 ? (
                        reviews.data.filter((reviews) => reviews.product._id == productId ).map((review) => (
                        <div key={review._id} className="border shadow-md p-3 mb-3 rounded flex justify-between">
                            <div>
                                <div className="flex items-center gap-3">
                                    <img src={review.user.image} alt={review.user.name} className="w-10 h-10 rounded-full" />
                                    <h3 className="text-lg font-medium">{review.user.name}</h3>
                                </div>
                                <p className="mt-2 text-gray-600">{review.comment}</p>
                                <p className="mt-3 text-yellow-500">⭐ ({review.rate} of 5)</p>
                            </div>
                            <div className="relative cursor-pointer" ref={(el) => (dropdownRefs.current[review._id] = el)}>
                                <img onClick={() => toggleDotsMenu(review._id)} src={Dots} alt="dots" className="text-sm w-1.5 svg-gray-700" />
                                { openDotsId === review._id &&
                                <div className='absolute z-10 right-[-2px] top-[-14px] pr-4 pt-4'>
                                    <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-gray-700 rounded'>
                                        <p onClick={() => handleEditClick(review)} className='cursor-pointer text-center pt-1 pl-1 pb-1 text-gray-200 p-hover'>Edit</p>
                                        <p onClick={() => handleDeleteReview(review._id)} className='cursor-pointer text-center pt-1 pl-1 pb-1 text-gray-200 p-hover'>Delete</p>
                                    </div>
                                </div>
                                }
                            </div> 
                        </div>
                        ))
                        ) : (
                        <p className="text-gray-500 text-center text-2xl">No reviews yet.</p>
                    )}
                </div>
                {/* Popup */}
                {isPopupOpenEdit && (
                    <div className="fixed top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.8)] flex justify-center items-center">
                        <div className="mt-10 bg-gray-100 w-75 md:w-[35%] p-4 border rounded shadow-md">
                            <h3 className="text-lg font-medium text-gray-700">Edit your review 🧐</h3>
                            <textarea
                                className="w-full p-2 border rounded mt-2"
                                placeholder="Write your review..."
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                            />
                            <div className="mt-2">
                                <label className="font-medium">Rating:</label>
                                <select
                                    value={rate}
                                    onChange={(e) => setRate(Number(e.target.value))}
                                    className="ml-2 border p-1 rounded">
                                    {[1, 2, 3, 4, 5].map((num) => (
                                        <option key={num} value={num}>
                                            {num} ⭐
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <button
                                onClick={handleUpdateReview}
                                disabled={loading}
                                className={`mt-3 text-gray-200 px-4 py-2 rounded cursor-pointer mr-2 bg-sky-800 hover:bg-sky-600 `}>
                                {loading ? "Updating..." : "Update Review"}
                            </button>
                            <button
                                onClick={handleCancel}
                                className="mt-3 text-gray-200 px-4 py-2 rounded cursor-pointer bg-rose-700 hover:bg-rose-600">
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
                {/* Review Form */}
                <div className="mt-10 w-[40%] bg-gray-200 p-4 border rounded shadow-md">
                    <h3 className="text-lg font-medium text-gray-700">Add a Review 😎</h3>
                    <textarea
                        className="w-full p-2 border rounded mt-2"
                        placeholder="Write your review..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                    />
                    <div className="mt-2">
                        <label className="font-medium">Rating:</label>
                        <select
                            value={rate}
                            onChange={(e) => setRate(Number(e.target.value))}
                            className="ml-2 border p-1 rounded">
                            {[1, 2, 3, 4, 5].map((num) => (
                                <option key={num} value={num}>
                                    {num} ⭐
                                </option>
                            ))}
                        </select>
                    </div>
                    <button
                        onClick={() => handleCreateReview(productId)}
                        disabled={loading}
                        className={`mt-3 text-gray-200 px-4 py-2 rounded cursor-pointer bg-teal-800 hover:bg-teal-700`}>
                        {loading ? "Submitting..." : "Submit Review"}
                    </button>
                </div>
            </div>
        </div>
        </>
    )
}

export default Reviews;