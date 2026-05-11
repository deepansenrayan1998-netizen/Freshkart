import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css'

import Header from './Components/Header';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Components/Home';
import Product from './Components/Product'
import Blog from './Components/Blog';
import Footer from './Components/Footer';
import { SearchProvider } from './Components/SearchContext';
import Loading from './Components/Loading';
import { useEffect, useState } from 'react';
import Cart from './Components/Cart';
import { CartContext } from './Components/CartContext';

function App() {
  const [loading, setLoading] = useState(true);
  
  useEffect (()=>{
    
    setTimeout(()=>{
      setLoading(false);
    }, 3000)
  })
  
  return (
  <>
  { loading ? (<Loading />) : (
        <CartContext>
          <BrowserRouter>
          <SearchProvider>
            <Header />
            <Routes>
                  <Route path='/' element={<Home />} />
                  <Route path='/products' element={<Product />} />
                  <Route path='/cart' element={<Cart />} />
                  <Route path='/blog' element={<Blog/>} />
            </Routes>
            </SearchProvider>
            <Footer />
          </BrowserRouter> 
        </CartContext>
  )}
    
  </> 
  );
}

export default App;
