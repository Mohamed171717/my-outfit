import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import payPal from '../assets/paypal.png'
import masterCard from '../assets/Mastercard.png'
import { CartContext } from '../context/SeperateContext'
import Order from '../components/Order'

const OrderPlace: React.FC = () => {

  const [method, setMethod] = useState('cash');
  const cartContext = useContext(CartContext);

  return (
    <div className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>
      {/* lift side */}
      <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>
        <div className='text-xl sm:text-2xl my-3'>
          <Title title1={'DELIVERY'} title2={'INFORMATION'} />
        </div>
        <div className='flex gap-3'>
          <input type='text' placeholder='First Name' className='border border-gray-600 py-1.5 px-3.5 w-full' />
          <input type='text' placeholder='Last Name' className='border border-gray-600 py-1.5 px-3.5 w-full' />
        </div>
        <input type='email' placeholder='Email' className='border border-gray-600 py-1.5 px-3.5 w-full' />
        <input type='text' placeholder='Address' className='border border-gray-600 py-1.5 px-3.5 w-full' />
        <div className='flex gap-3'>
          <input type='text' placeholder='City' className='border border-gray-600 py-1.5 px-3.5 w-full' />
          <input type='text' placeholder='State' className='border border-gray-600 py-1.5 px-3.5 w-full' />
        </div>
        <div className='flex gap-3'>
          <input type='number' placeholder='Zipcode' className='border border-gray-600 py-1.5 px-3.5 w-full' />
          <input type='text' placeholder='Country' className='border border-gray-600 py-1.5 px-3.5 w-full' />
        </div>
        <input type='number' placeholder='Phone Number' className='border border-gray-600 py-1.5 px-3.5 w-full' />
      </div>
      {/* right side */}
      <div>
        <div className='min-w-80'>
        <Order {...cartContext} />
        </div>
        <div className='mt-8'>
          <Title title1={'PAYMENT'} title2={'METHOD'} />
        </div>
        <div className='flex flex-col gap-3 lg:flex-row'>
          <div onClick={() => setMethod('paypal')} className='flex items-center p-2 px-3 border cursor-pointer'>
            <p className={`min-w-3.5 h-3.5 border rounded-full ${ method === 'paypal' ? 'bg-emerald-500 border-none' : ''}`}></p>
            <img src={payPal} className='h-5 mx-4' alt='photo' /><span className='text-gray-500 text-sm mx-4 font-medium'>PAYPAL</span>
          </div>
          <div onClick={() => setMethod('mastercard')} className='flex items-center p-2 px-3 border cursor-pointer'>
            <p className={`min-w-3.5 h-3.5 border rounded-full ${ method === 'mastercard' ? 'bg-emerald-500 border-none' : ''}`}></p>
            <img src={masterCard} className='h-5 mx-4' alt='photo' /><span className='text-gray-500 text-sm mx-4 font-medium'>MASTERCARD</span>
          </div>
          <div onClick={() => setMethod('cash')} className='flex items-center p-2 px-3 border cursor-pointer'>
            <p className={`min-w-3.5 h-3.5 border rounded-full ${ method === 'cash' ? 'bg-emerald-500 border-none' : ''}`}></p>
            <p className='text-gray-500 text-sm mx-4 font-medium'>CASH ON DELIVERY</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderPlace;