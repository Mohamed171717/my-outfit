import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { AuthService } from '../model/Auth/Auth.service';
import { toast } from 'react-toastify';



const Login: React.FC = () => {

  const navigate = useNavigate();
  const [loginData, setLoginData] = useState( {
    username: '',
    password: '',
  });

  const handlerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value})
  }

  const handlerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
        await AuthService.login( {
        username: loginData.username,
        password: loginData.password,
      }).then((response) => {
        const token = response.token;
        if (token) {
          localStorage.setItem('token', token);
        }
      });
      navigate('/')
        toast.success("Loged in successfully!");
    } catch {
      document.getElementById('error')?.classList.toggle('hidden');
      document.getElementById('err')?.classList.toggle('hidden');
      document.getElementById('error')?.classList.toggle('block');
      document.getElementById('err')?.classList.toggle('block');
    }
  }


  return (
    <form onSubmit={handlerSubmit} className='flex flex-col w-[90%] sm:max-w-96 gap-4 mt-14 h-90 text-gray-800 m-auto'>
      <div className='inline-flex items-center gap-2 mb-2 mt-10 '>
        <p className='prata-regular text-3xl'>Login</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-800'/>  
      </div>
      <input 
        onChange={handlerChange} 
        name='username' 
        value={loginData.username} 
        type='email' className='w-full px-3 py-2 border border-gray-800' 
        placeholder='Your Email' required
      />
      <p id='error' className='text-rose-700 text-sm hidden'>Invalid email please try again.</p>
      <input 
        onChange={handlerChange} 
        name='password' 
        value={loginData.password} 
        type='password' className='w-full px-3 py-2 border border-gray-800' 
        placeholder='Your Password' required
        />
        <p id='err' className='text-rose-700 text-sm hidden'>Invalid passowrd please try again.</p>
      <div className='flex justify-between w-full my-2 text-sm mt-[3px]'>
        <p className='cursor-pointer'>Forget Your Password?</p>
        <Link to='/signup'><p className='cursor-pointer'>Create An Account!</p></Link>
      </div>
      <button className='w-full cursor-pointer px-4 py-2 text-lg hover:bg-gray-800 text-gray-200 font-light bg-gray-600'>Login</button>
    </form>
  )
}

export default Login