import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthService } from '../model/Auth/Auth.service';
import { toast } from 'react-toastify';


const SignUp: React.FC = () => {

    const navigate = useNavigate();
    const [signData, setSignData] = useState({
        name: '',
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const handlerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSignData({...signData, [e.target.name]: e.target.value });
    }

    const handlerSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await AuthService.signUp({
                name: signData.name,
                username: signData.username,
                email: signData.email,
                password: signData.password,
                confirmPassword: signData.confirmPassword
            });
            navigate('/login');
            toast.success("Signup successfully!");
        } catch {
            document.getElementById('error1')?.classList.toggle('hidden');
            document.getElementById('error2')?.classList.toggle('hidden');
            document.getElementById('error3')?.classList.toggle('hidden');
            document.getElementById('error4')?.classList.toggle('hidden');
            document.getElementById('error5')?.classList.toggle('hidden');
            document.getElementById('error1')?.classList.toggle('block');
            document.getElementById('error2')?.classList.toggle('block');
            document.getElementById('error3')?.classList.toggle('block');
            document.getElementById('error4')?.classList.toggle('block');
            document.getElementById('error5')?.classList.toggle('block');
        }
    }

    return (
    <form onSubmit={handlerSubmit} className='flex flex-col w-[90%] sm:max-w-96 gap-4 mt-14 h-fit text-gray-800 m-auto'>
        <div className='inline-flex items-center gap-2 mb-2 mt-10 '>
            <p className='prata-regular text-3xl'>Signup</p>
            <hr className='border-none h-[1.5px] w-8 bg-gray-800'/>  
        </div>
        <input onChange={handlerChange} name='name' value={signData.name} type='text' className='w-full px-3 py-2 border border-gray-800' placeholder='Your Name' required/>
        <p id='error1' className='text-rose-700 text-sm hidden'>Invalid name please try again.</p>
        <input onChange={handlerChange} name='username' value={signData.username} type='text' className='w-full px-3 py-2 border border-gray-800' placeholder='Username' required/>
        <p id='error2' className='text-rose-700 text-sm hidden'>Invalid username please try again.</p>
        <input onChange={handlerChange} name='email' value={signData.email} type='email' className='w-full px-3 py-2 border border-gray-800' placeholder='Your Email' required/>
        <p id='error3' className='text-rose-700 text-sm hidden'>Invalid email please try again.</p>
        <input onChange={handlerChange} name='password' value={signData.password} type='password' className='w-full px-3 py-2 border border-gray-800' placeholder='Your Password' required/>
        <p id='error4' className='text-rose-700 text-sm hidden'>Invalid password please try again.</p>
        <input onChange={handlerChange} name='confirmPassword' value={signData.confirmPassword} type='password' className='w-full px-3 py-2 border border-gray-800' placeholder='Confirm Password' required/>
        <p id='error5' className='text-rose-700 text-sm hidden'>Invalid confirm password please try again.</p>
        <div className='flex justify-between w-full my-2  text-sm mt-[3px]'>
            <p className='cursor-pointer'>Forget Your Password?</p>
            <Link to='/login'><p className='cursor-pointer'>Login Here!</p></Link>
        </div>
        <button className='w-full cursor-pointer px-4 py-2 text-lg 
            hover:bg-gray-800 text-gray-200 font-light bg-gray-600'>Signup
        </button>
    </form>
    )
}

export default SignUp;