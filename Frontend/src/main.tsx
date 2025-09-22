import { createRoot } from 'react-dom/client'
import ShopContextProvider from './context/ShopContext.tsx'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './css/index.css'
import '@fortawesome/react-fontawesome'
import '@fortawesome/fontawesome-svg-core'
import CartContextProvider from './context/CartContext.tsx'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <ShopContextProvider>
    <CartContextProvider>
      <App />
    </CartContextProvider>
    </ShopContextProvider>
  </BrowserRouter>
)
