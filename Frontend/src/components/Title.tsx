import React from 'react'

type Titles = {
    title1: string,
    title2: string,
}

const Title: React.FC<Titles> = ({ title1, title2 }) => {
    return (
        <>
        <div className='inline-flex gap-2 items-center mb-3'>
            <p className='text-gray-500 text-2xl lg:text-4xl'>{title1} <span className='text-gray-700 font-medium text-2xl lg:text-4xl'>{title2}</span></p>
            <p className='w-8 sm:w-12 h-[1px] sm:h-[2px] bg-gray-700'></p>
        </div>
        </>
    )
}

export default Title;