
import { Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Collections from './pages/Collections';
import Product from './pages/Product';
import Login from './pages/Login';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SignUp from './pages/SignUp';
import OrderPlace from './pages/OrderPlace';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import Electronics from './pages/Categories/Electronics';
import Clothes from './pages/Categories/Clothes';
import HealthCare from './pages/Categories/HealthCare';


function App() {
  
  return (
    <>
    <div className='sm: px-[5vw] md: px[7vw] lg: px[9vw]'>
      <ToastContainer />
      <Navbar />
      <Routes>
        <Route path='/' element={ <Home /> } />
        <Route path='/cart' element={ <Cart /> } />
        <Route path='/Collections' element={ <Collections /> } />
        <Route path='/electronics' element={ <Electronics /> } />
        <Route path='/clothes' element={ <Clothes /> } />
        <Route path='/health-care' element={ <HealthCare /> } />
        <Route path='/order-place' element={ <OrderPlace /> } />
        <Route path='/profile' element={ <Profile /> } />
        <Route path='/product/:productId' element={ <Product /> } />
        <Route path='/login' element={ <Login /> } />
        <Route path='/signup' element={ <SignUp /> } />
        <Route path='*' element={ <NotFound /> } />
      </Routes>
    </div>
      <Footer />
    </>
  )
}

export default App;
