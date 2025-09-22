import React, { useState } from 'react';
import dropDown from '../assets/caret-down-solid.svg';




const Filter:React.FC = () => {

    const [ showFilter, setShowFilter ] = useState(false);

    const toggleFilter = () => setShowFilter(!showFilter);


    return (
        <>
            <div className='min-w-60'>
            <p onClick={toggleFilter} className='my-2 text-xl flex items-center cursor-pointer font-bold gap-2'>Filter Opthion
            <img src={dropDown} alt='photo' className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`}/>
            </p>
            {/* category filter */}
            <div className={`border shadow-md border-radus border-gray-500 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
            <p className='mb-3 text-sm font-semibold '>CATEGORIES</p>
            <div className='flex flex-col text-sm gap-2 font-light text-gray-700'>
                <p className="flex gap-2">
                <input type="checkbox" className="w-3" /> Electronics
                </p>
                <p className="flex gap-2">
                <input type="checkbox" className="w-3" /> Clothes
                </p>
                <p className="flex gap-2">
                <input type="checkbox" className="w-3" /> Health Care
                </p>
            </div>
            </div>
            {/* subCategory */}
            <div className={`border shadow-md border-radus border-gray-500 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
            <p className='mb-3 text-sm font-semibold'>SUBCATEGORIES</p>
            <div className='flex flex-col text-sm gap-2 font-light text-gray-700'>
                <p className="flex gap-2">
                <input type="checkbox" className="w-3"/> Devices
                </p>
                <p className="flex gap-2">
                <input type="checkbox" className="w-3"/> Mobile Phones
                </p>
                <p className="flex gap-2">
                <input type="checkbox" className="w-3"/> Video Games
                </p>
                <p className="flex gap-2">
                <input type="checkbox" className="w-3"/> Men's Fashion
                </p>
                <p className="flex gap-2">
                <input type="checkbox" className="w-3"/> Women's Fashion
                </p>
                <p className="flex gap-2">
                <input type="checkbox" className="w-3"/> Kids's Fashion
                </p>
                <p className="flex gap-2">
                <input type="checkbox" className="w-3"/> Skin Care
                </p>
                <p className="flex gap-2">
                <input type="checkbox" className="w-3"/> Medical Equipment
                </p>
                <p className="flex gap-2">
                <input type="checkbox" className="w-3"/> Medical Equipment
                </p>
            </div>
            </div>
        </div>
        </>
    )
}

export default Filter;