import React, { useContext } from 'react';
import hero from '../assets/landing.jpg'
import Title from './Title';
import  goldStar  from '../assets/star-solid.svg';
import  silverStar  from '../assets/star-regular.svg';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/SeperateContext';

const Hero:React.FC = () => {

    const shopContext = useContext(ShopContext)

    const { products, loading } = shopContext

    return (
        <>
        <div className="flex flex-col sm:flex-row border color">
            {/* left side */}
            <div className="w-f flex sm:w-1/2 items-center justify-center py-10 sm:py-0">
                <div>
                    <div className="flex items-center gap-2">
                        <p className="w-8 md:w-11 h-[2px] bg-gray-800"></p>
                        <p className="text-sm font-medium md:text-lg text-gray-800">OUR BESTSELLER</p>
                    </div>
                    <h2 className="leading-relaxed text-3xl lg:text-5xl sm:py-3 font-semibold text-gray-800">Latest Arrivals</h2>
                    <div className="items-center flex gap-2">
                        <p className="text-sm font-medium md:text-lg text-gray-800">SHOP NOW</p>
                        <p className="w-8 md:w-11 h-[2px] bg-gray-800"></p>
                    </div>
                </div>
            </div>
            {/* right side */}
            <img className=" w-full sm:w-1/2" src={hero} alt="hero" />
        </div>
        {/* latest collections */}
        <div className='my-10'>
            <div className='text-center text-3xl py-8'>
                <Title title1={'LATEST'} title2={'COLLECTIONS'} />
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
                In fashion, there is a notable shift toward versatile, timeless pieces that blend comfort with style, 
                often incorporating bold colors, unique textures, and gender neutral designs.
                </p>
            </div>
            {/* rendering products */}
            <div className='grid grid-cols grid-l-1024 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 max-w-[70%] m-auto gap-10 gap-y-6'>
                {
                    loading && products.length === 0? <p className='text-center font-semibold text-xl'>Loading...</p> :
                    products.slice(0,8).map(product => {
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
        </div>
        {/* bestseller */}
        <div className='my-10'>
            <div className='text-center text-3xl py-8'>
                <Title title1={'BESTSELLER'} title2={'OF THE WEEK'} />
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
                    Ultimately, the success of a best-selling item hinges on its ability to meet consumer needs and stand out in a competitive market
                </p>
            </div>
            {/* rendering bestseller products */}
            <div className='grid grid-cols grid-l-1024 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 max-w-[70%] m-auto gap-10 gap-y-6'>
                {
                    products.filter( product => product.sold > 20).map( product => {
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
        </div>
        </>
    )
}

export default Hero