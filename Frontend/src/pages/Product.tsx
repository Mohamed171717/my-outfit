import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { DataEntity } from '../model/Products/Products.interface';
import  goldStar  from '../assets/star-solid.svg';
import  silverStar  from '../assets/star-regular.svg';
import {CartContext, ShopContext } from '../context/SeperateContext';
import { toast } from 'react-toastify';
import Reviews from '../components/Reviews';


const Product:React.FC = () => {

  const { productId } = useParams();
  const shopContext = useContext(ShopContext);
  const { handleAddToCart, adding } = useContext(CartContext);
  const [product, setProduct] = useState<DataEntity>();
  
  const { products, loading } = shopContext;
  
  useEffect(() => {
    if (products.length > 0 && productId) {
      const foundProduct = products.find((item) => item._id === productId);
      setProduct(foundProduct);
    }
  }, [productId, products]);
  
  if (!shopContext) {
    toast.error("Context is not available!");
    return null;
  }

  if (loading) return <p className='text-center text-3xl'>Loading...</p>;
  if (!product) return <p className='text-center text-3xl'>Product not found</p>; 


  return product ? (
    <>
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      {/* product data */}
      <div className='flex flex-col sm:flex-row gap-12 sm:gap-3'>
        {/* product images */}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[11.9%] w-full '>
            {
              product.images!.map((image,index) => (
                <img src={image} key={index} alt={`product-${index+1}`} className='sm:w-full w-[24%] sm:mb-3 flex-shrink-0 cursor-pointer' />
              ))
            }
          </div>
          <div className='w-full sm:w-[50%]'>
            <img src={product.cover!} alt='cover' className='w-full h-auto' />
          </div>
        </div>
        {/* product details */}
        <div className='flex-1'>
          <h2 className='text-2xl font-semibold text-gray-700'>{product.name}</h2>
          <div className='flex items-center gap-1 mt-2'>
            {/* check for which is gold star and silver based on product rating */}
            {Array.from({ length: 5 }, (_, index) => (
              <img 
                key={index} 
                src={index < product.rateAvg ? goldStar : silverStar} 
                alt="star" 
                className="w-4 font-semibold yellow-500" 
              />
            ))}
            <p className='text-gray-600 text-sm'>({product.rateAvg})</p>
          </div>
          <p className='mt-5 font-medium text-gray-700 text-3xl'>${product.price}</p>
          <p className='mt-5 text-gray-500 md:w-4/5'>${product.description}</p>
        <div className='flex flex-col gap-4 my-8'>
          <p>Sizes:</p>
          <div className='flex gap-2'>
            <button className='border by-2 px-4 bg-gray-100 cursor-pointer'>S</button>
            <button className='border by-2 px-4 bg-gray-100 cursor-pointer'>M</button>
            <button className='border by-2 px-4 bg-gray-100 cursor-pointer'>L</button>
            <button className='border by-2 px-4 bg-gray-100 cursor-pointer'>XL</button>
          </div>
        </div>
        <button 
          onClick={() => handleAddToCart(product._id)} 
          className={`hover:bg-gray-700 rounded text-gray-200 py-4 px-4 mr-2 text-sm bg-gray-500 cursor-pointer ${adding ? 'opacity-50 cursor-not-allowed': ''}`}>
            { adding ? 'Adding': 'ADD TO CART'}
        </button> 
        {/* <button 
          onClick={handleAddToCart} 
          className={`hover:bg-rose-900 text-gray-200 py-4 px-4 text-sm ml-2 bg-rose-800 cursor-pointer ${adding ? 'opacity-50 cursor-not-allowed': ''}`}>
            { adding ? 'Adding': 'CLEAR CART'}
        </button> */}
        <hr className='mt-8 sm:w-4/5' />
        <div className='flex flex-col gap-1 text-sm mt-5 text-gray-500'>
          <p>100% Original product.</p>
          <p>Cash on delivery is avaliable in this product.</p>
          <p>easy return and exchange policy within 7 days.</p>
        </div>
        </div>
      </div>
      {/* description & review */}
      <div className='mt-20'>
        <Reviews productId={product._id}/>        
      </div>
      <div className='mt-20'>
        <div className='flex mb-1'>
          <p className="border px-5 py-3 rounded text-sm bg-gray-700 text-gray-200">Descriptions</p>
        </div>
        <div className='flex flex-col gap-4 shadow-md rounded border px-6 py-6 text-sm text-gray-500'>
          <p>At OUTFIT, we believe in making your shopping experience as enjoyable and efficient as possible. Whether you're browsing on your computer, tablet, 
            or smartphone, our responsive design ensures a smooth and enjoyable experience across all devices.
          </p>
          <p>Join our growing community of happy shoppers today and discover why OUTFIT is the preferred choice for online shopping. 
            Start exploring now and find exactly what you're looking for and maybe even a few surprises along the way!
          </p>
        </div>           
      </div>
    </div>
    </>
  ) : <div className='opacity-0'></div> 
}

export default Product;