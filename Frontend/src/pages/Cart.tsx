import React, { useContext } from 'react'
import Title from '../components/Title';
import removeCart from '../assets/trash-can-solid.svg'
import Order from '../components/Order';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/SeperateContext';

const Card: React.FC = () => {

  const { handleremoveFromCart, handleUpdateQuantity, handlerChange } = useContext(CartContext);
  const cartContext = useContext(CartContext);
  const  navigate  = useNavigate();

  const { items } = cartContext;

  return (
    <div className='border-t pt-14'>
      <div className='text-2xl mb-3'>
        <Title title1={'YOUR'} title2={'CART'}/>
      </div>
      <div>
        { cartContext.items?.length === 0 ? 
          <h2 className='text-2xl h-100 text-gray-700 text-center mt-10'>Your Cart Is Empty!!</h2> : items && items.map( (item) => {
          return (
            <div key={item._id} className='grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4 py-4 border-b border-t text-gray-700'>
              <div className='flex items-start gap-6'>
                <img src={item.product.cover} alt={item.product.name} className='w-16 sm:w-20' />
                <div>
                  <p className='text-xs sm:text-lg font-medium'><span className='text-gray-500'>Name:</span> {item.product.name}</p>
                  <div className='flex items-center gap-5 my-2'>
                    <p><span className='text-gray-500'>Price:</span> ${item.price}</p>
                  </div>
                  <p><span className='text-gray-500'>Quantity:</span> {item.quantity}</p>
                </div>
              </div>
              <div>
                <input name={item._id} value={items?.find(i => i._id === item._id)?.quantity || 1} 
                  onChange={(e) => handlerChange(e, item._id)}
                  className='border max-w-10 sm:max-w-20 px-1 py-1 sm:px-2' type='number'
                />
                <button onClick={ () => handleUpdateQuantity(item._id, items?.find(i => i._id === item._id)?.quantity || 1 )} 
                  className='hover:bg-gray-800 text-gray-200 mx-4 py-2 px-4 mr-2 text-sm font-medium bg-gray-500 cursor-pointer'>Update Quantity
                </button>
              </div>
              <img onClick={() => {handleremoveFromCart(item._id)}} className='w-3 svg-gray-700 sm:w-4 mr-4 cursor-pointer' src={removeCart} alt='bin' />
            </div>
          )
        })}
      </div>
      {/* i seperate the properties passing to the component */}
      <Order {...cartContext} />
        <button 
          onClick={() => navigate('/order-place')} 
          className=' w-fit text-gray-200 bg-gray-500 hover:bg-gray-800 px-3 py-3 font-medium my-2 text-sm cursor-pointer'>Checkout
        </button>
    </div>
  )
}

export default Card;