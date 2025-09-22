import React from 'react'
import logo from '../../public/logo2.png'

const Footer:React.FC = () => {
  return (
    <>
    <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 py-10 mt-40 bg-gray-800 text-sm sm: px-[5vw] md: px[7vw] lg: px[9vw]">
      <div>
        <img src={logo} className='mb-5 w-40' alt='photo' />
        <p className='w-full md:w-2/3 text-gray-200'>Join our growing community of happy shoppers today and discover why OUTFIT is the preferred choice for online shopping. 
          Start exploring now and find exactly what you're looking for and maybe even a few surprises along the way!
        </p>
      </div>
      <div>
        <p className='text-xl mb-5 font-medium text-gray-200'>COMPANY</p>
        <ul className='flex flex-col gap-1 text-gray-200'>
          <li className='mb-2'>About Us</li>
          <li className='mb-2'>Help Center</li>
          <li className='mb-2'>Contact Us</li>
        </ul>
      </div>
      <div>
        <p className='text-xl mb-5 font-medium text-gray-200'>GET IN TOUCH</p>
        <ul className='flex flex-col gap-1 text-gray-200'>
          <li className='mb-2'>+20 115847649</li>
          <li className='mb-2'>contact@gmail.com</li>
          <li className='mb-2'>egypt, cairo, zagazig</li>
        </ul>
      </div>
    </div>
    <div className='bg-gray-800'>
      <hr className='text-gray-500'></hr>
      <p className='text-center text-gray-200 font-semibold text-xs pb-4 pt-4'>Copyright 2025 OUTFIT. All rights reserved.</p>
    </div>
    </>
  )
}

export default Footer