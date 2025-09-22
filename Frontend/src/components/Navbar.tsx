import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useContext, useEffect, useRef, useState } from 'react'
import shop from '../assets/bag-shopping-solid.svg'
import menu from '../assets/bars-solid.svg'
import login from '../assets/right-to-bracket-solid.svg'
import { CartContext } from '../context/SeperateContext'
import { toast } from 'react-toastify'

const Navbar = () => {

    const navigate = useNavigate();

    const profileRef = useRef<HTMLDivElement | null>(null);
    const categoryRef = useRef<HTMLDivElement | null>(null);
    const menuRef = useRef<HTMLDivElement | null>(null);
    const cartContext = useContext(CartContext);
    const [openProfile, setOpenProfile] = useState(false);
    const [openMenu, setOpenMenu] = useState(false);
    const [openCategory, setOpenCategory] = useState(false);
    const [ isLogin, setIsLogin ] = useState<boolean>(false);
    const [ cartCount, setCartCount ] = useState(cartContext.items?.length || 0);
    
    useEffect(() => {
        const token = localStorage.getItem('token');
        setIsLogin(!!token);
        if(cartContext.items && cartContext.items.length) {
            setCartCount(cartContext.items.length || 0);
        }
    },[cartContext.items]);

    function handleClickOutside(event: MouseEvent) {
        if (event.target instanceof Node) {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                    setOpenProfile(false);
                }
                if (categoryRef.current && !categoryRef.current.contains(event.target)) {
                    setOpenCategory(false);
                }
                if (menuRef.current && !menuRef.current.contains(event.target)) {
                    setOpenMenu(false);
            }
        }
    };

    useEffect(() => {
        // Add event listener
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsLogin(false);
        toast.success('You have been logged out');
        navigate('/login');
    };

    return (
        <div className="flex items-center justify-between py-5 font-medium">
            <Link to='/'><h1 className='font-bold text-4xl text-gray-800'>OUTFIT</h1></Link>
            <ul className=" hidden sm:flex text-sm gap-5" >
                <NavLink to='/' className='flex flex-col gap-1 items-center'>
                    <p className='font-semibold text-lg text-gray-800'>HOME</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-800 hidden'/>
                </NavLink>
                <NavLink to='/collections' className='flex flex-col gap-1 items-center'>
                    <p className='font-semibold text-lg text-gray-800'>COLLECTIONS</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-800 hidden'/>
                </NavLink>
                {/* dropdown category */}
                <div className='relative' ref={categoryRef}>
                    <a onClick={() => setOpenCategory(!openCategory)} className='flex flex-col gap-1 cursor-pointer items-center'>
                        <p className='font-semibold text-lg text-gray-800'>CATEGORIES</p>
                        <hr className='w-2/4 border-none h-[1.5px] bg-gray-800 hidden'/>
                    </a>
                    { openCategory && (
                    <div className='absolute z-10 right-[-35px] top-[30px]'>
                        <div className='flex flex-col gap-3 w-50 py-3 px-5 bg-gray-700 rounded'>
                            <Link to='/electronics'><p className='cursor-pointer border-b border-gray-200 text-center pt-1 pl-1 pb-1 text-gray-200 p-hover'>Electronics</p></Link>
                            <Link to='/clothes'><p className='cursor-pointer border-b border-gray-200 text-center pt-1 pl-1 pb-1 text-gray-200 p-hover'>Clothes</p></Link>
                            <Link to='/health-care'><p className='cursor-pointer text-center pt-1 pl-1 pb-1 text-gray-200 p-hover'>Healthcare</p></Link>
                        </div>
                    </div>
                    )}
                </div> 
            </ul>
            <div className='flex items-center gap-6'>
                {/* dropdown profile */}
                <div className='relative' ref={profileRef}>
                    <a onClick={() => setOpenProfile(!openProfile)} className='cursor-pointer'><img src={login} className='w-5 svg-gray-700' alt='photo' /></a>
                    { openProfile && (
                    <div className='absolute z-10 right-0 top-[30px]'>
                        <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-gray-700 rounded'>
                            <Link to='/profile'><p className='cursor-pointer text-center border-b border-gray-200 pt-1 pl-1 pb-1 text-gray-200 p-hover'>My Profile</p></Link>
                            <Link to='/order-place'><p className='cursor-pointer text-center border-b border-gray-200 pt-1 pl-1 pb-1 text-gray-200 p-hover'>Orders</p></Link>
                            { isLogin ? <Link onClick={handleLogout} to='/'><p className='cursor-pointer text-center pt-1 pl-1 pb-1 text-gray-200 p-hover'>Logout</p></Link>
                            : <Link to='/login'><p className='cursor-pointer text-center pt-1 pl-1 pb-1 text-gray-200 p-hover'>Login</p></Link> }
                        </div>
                    </div>
                    )}
                </div> 
                <Link to='/cart' className='relative'>
                    <img src={shop} className='w-5 min-w-5 svg-gray-700' alt="icon" />
                    {cartCount > 0 && 
                        <p className='absolute right-[-5px] bottom-[-5px] text-center bg-rose-800 w-4 leading-4 text-[8px] text-gray-200 rounded-full aspect-square'>
                            {cartCount}
                        </p>
                    }
                </Link>
                {/* dropdown menu */}
                <img onClick={() => setOpenMenu(!openMenu)} src={menu} className='w-5 cursor-pointer svg-gray-700 sm:hidden' alt='icon' />
                <div className='relative' ref={menuRef}>
                    { openMenu && (
                        <div className='absolute z-10 right-0 top-[30px]'>
                            <div className='flex flex-col gap-2 w-50 py-3 px-5 bg-gray-300 rounded'>
                                <Link to='/'><p className='cursor-pointer text-center border-b border-gray-700 pt-1 pl-1 pb-1 text-gray-700 p-hover'>HOME</p></Link>
                                <Link to='/collections'><p className='cursor-pointer text-center border-b border-gray-700 pt-1 pl-1 pb-1 text-gray-700 p-hover'>COLLECTIONS</p></Link>
                                <a onClick={ () => setOpenCategory(!openCategory)} className='cursor-pointer text-center pl-6 border-b text-gray-700' >CATEGORIES</a>
                            </div>
                        </div>
                    )}
                </div> 
            </div>
        </div>
    )
}

export default Navbar