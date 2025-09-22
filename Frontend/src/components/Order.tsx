import React from 'react'
import Title from './Title';
import { Data } from '../model/Cart/Cart.interface';


const Order:React.FC<Data>= ({totalPrice, taxPrice}) => {


    return (
        <div className='flex justify-start mb-10 mt-20'>
        <div className='w-full sm:w-[450px]'>
          <div className='text-2xl mb-3'>
            <Title title1={'CART'} title2={'TOTALS'}/>
          </div>
          <div className='flex flex-col mt-2 gap-2 text-sm'>
            <div className='flex justify-between'>
              <p><span className='text-gray-500'>Subtotal:</span></p>
              <p> ${totalPrice}</p>
            </div>
            <hr/>
            <div className='flex justify-between'>
              <p><span className='text-gray-500'>Tax:</span></p>
              <p>${taxPrice}</p>
            </div>
            <hr/>
            <div className='flex justify-between'>
              <p><span className='text-gray-500'>Total:</span></p>
              <p> ${taxPrice + totalPrice}</p>
            </div>
          </div>
        </div>
      </div>
    )
}

export default Order;