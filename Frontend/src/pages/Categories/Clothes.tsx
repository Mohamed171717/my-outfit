
import React, { useEffect, useState } from 'react';
import { DataEntity, Pagination } from '../../model/Products/Products.interface';
import { ProductsService } from '../../model/Products/Products.Service';
import { toast } from 'react-toastify';
import goldStar from '../../assets/star-solid.svg';
import silverStar from '../../assets/star-regular.svg';
import Filter from '../../components/Filter';
import Title from '../../components/Title';
import { Link } from 'react-router-dom';


    interface IState {
        loading: boolean,
        products: DataEntity[],
        errorMsg: string | null
    }

const Clothes: React.FC = () => {

    const [ searchQuery, setSearchQuery ] = useState<string>('');
    const [ pagination, setPagination ] = useState<Pagination>({
        curruntPage: 1,
        limit: 20,
        totalPages: 20,
        next: 0,
    });

    const [ state, setState] = useState<IState>({
        loading: true,
        products: [] as DataEntity[],
        errorMsg: " "
    });

    // search handling
    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        event.preventDefault();
        setSearchQuery(event.target.value);
    };
    // pagination handling 
    const handlePageClick = (newPage: number) => {
        if (newPage > 0 && newPage <= pagination.totalPages) {
            setPagination((prev) => ({ ...prev, curruntPage: newPage }));
        }
    };

    const renderPageNumbers = () => {
        const { curruntPage, totalPages } = pagination;
        const pagesToShow = 0; // Number of pages before and after the current page
        const pages = new Set([1, totalPages]); // Always show first and last page
        // Add pages around the current page
        for (let i = Math.max(1, curruntPage - pagesToShow); i <= Math.min(totalPages, curruntPage + pagesToShow); i++) {
            pages.add(i);
        }
    
        const sortPages = [...pages].sort((a, b) => a - b);
    
        return sortPages.reduce((result: JSX.Element[], page, index) => {
            if (index > 0 && page - sortPages[index - 1] > 1) {
                result.push(<li className='mx-1 text-center' key={`dots-${index}`}>...</li>);
            }
            result.push(
                <li key={page}>
                <button
                    onClick={() => handlePageClick(page)}
                    className={`px-4 h-10 flex items-center justify-center border ${
                    curruntPage === page
                        ? "text-blue-600 border-blue-300 bg-blue-50"
                        : "text-gray-500 bg-white border-gray-300 hover:bg-gray-100 hover:text-gray-700"
                    }`}
                >
                    {page}
                </button>
                </li>
            );
            return result;
        }, []);
    };
    
    useEffect(() => {
        setState( (state) => ({ ...state, loading: true }) );
        ProductsService.getFilterProducts(searchQuery, pagination.curruntPage, "66d893ba8512bd5fab243b4d").then( (res) => {
            setState( (state) => ({ ...state, loading: false, products: res.data }) );
            setPagination(res.pagination);
            console.log(res.data);
            
        }).catch( err => {
            setState( (state) => ({ ...state, loading: false, errorMsg: err.message }) );
            toast.error("Failed to fetch products");
        })
    }, [searchQuery, pagination.curruntPage])

    const { loading, products } = state;


    return (
        <>
        <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
        {/* filter side */}
        <Filter />
        {/* right side */}
        <div className='flex-1'>
            <div className='flex justify-between flex-col-reverse lg:flex-row text-base sm:text-2xl max-w-[70%] m-auto mb-6'>
            <Title title1={'Clothes'} title2={'Products'}/>
            {/* search bar */}
            <form className="max-w-1/2">
                <div className="relative">
                    <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                        </svg>
                    </div>
                    <input type="search" 
                    id="default-search"
                    onChange={handleSearchChange}
                    value={searchQuery} 
                    className="block sm:w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-gray-200 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:inset-ring-gray-200 dark:focus:border-gray-200" placeholder="Search..." required />
                </div>
            </form>
            </div>
            <div className='grid grid-cols sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-3 grid-1024 max-w-[70%] m-auto gap-10 gap-y-6'>
                    {
                    loading && products.length === 0? <p className='text-center font-semibold text-xl'>Loading...</p> :
                    products.filter((prods) => prods.subcategory?.category.name === 'Clothes').map(product => {
                        return (
                            <Link to={`/product/${product._id}`} key={product._id} className="cursor-pointer">
                            <div className="box">
                                <div className="data w-[70%]">
                                    <img className="hover:scale-105 border border-gray-400 transition ease-in-out" src={product.cover!} alt={product.name} />
                                </div>
                                <div className="info">
                                    <h3 className="text-gray-300 pt-3 pb-1 text-xl">{product.name}</h3>
                                    <div className='flex flex-col justify-between pb-2 mt-2'>
                                        <p className="text-gray-300 text-sm font-medium">${product.price}</p>
                                        <div className='flex my-3 gap-1'>
                                            {Array.from({ length: 5 }, (_, index) => (
                                            <img key={index} src={index < product.rateAvg ? goldStar : silverStar} alt="star" className="w-4 font-semibold yellow-500" />))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Link>
                            )
                        })
                        }
            </div>
            {/* pagination */}   
            <nav aria-label="Page navigation">
                <ul className="flex items-center justify-center -space-x-px mt-10 h-10 text-base">
                    {/* Previous Button */}
                    <li>
                        <button
                        onClick={() => handlePageClick(pagination.curruntPage - 1)}
                        disabled={pagination.curruntPage === 1}
                        className={`px-4 h-10 flex items-center justify-center border rounded-s-lg ${
                            pagination.curruntPage === 1
                            ? "opacity-50 cursor-not-allowed text-gray-500 bg-gray-200"
                            : "text-gray-500 bg-white border-gray-300 hover:bg-gray-100 hover:text-gray-700"
                        }`}
                        >
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 6 10">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 1 1 5l4 4"/>
                        </svg>
                        </button>
                    </li>
                    {/* Page Numbers */}
                    {renderPageNumbers()}
                    {/* Next Button */}
                    <li>
                        <button
                        onClick={() => handlePageClick(pagination.curruntPage + 1)}
                        disabled={pagination.curruntPage === pagination.totalPages}
                        className={`px-4 h-10 flex items-center justify-center border rounded-e-lg ${
                            pagination.curruntPage === pagination.totalPages
                            ? "opacity-50 cursor-not-allowed text-gray-500 bg-gray-200"
                            : "text-gray-500 bg-white border-gray-300 hover:bg-gray-100 hover:text-gray-700"
                        }`}
                        >
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 6 10">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4"/>
                        </svg>
                        </button>
                    </li>
                    </ul>
                </nav>
        </div>
        </div>
        </>
    )
}

export default Clothes;