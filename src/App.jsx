import React, { useState } from 'react'
import Navbar from './components/navbar/Navbar'
import Footer from './components/footer/Footer'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import User from './pages/User'
import Cart from './pages/Cart'
import Heart from './pages/Heart'
import SinglePage from './components/singlePage/SinglePage'

function App() {
  const [ cartItems, setCartItems ] = useState([])
  const [ heartItems, setHeartItems ] = useState([])

  // Savatga qo'shish
  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id)
      if(existing) {
        return prev.map(item => 
          item.id === product.id   // prev.id emas, product.id bo'lishi kerak
          ? {...item, quantity: item.quantity + 1}
          : item
        )
      }
      return [...prev, {...product, quantity: 1}] 
    })
  }

  // Heartga qo'shish va o'chirish (toggle)
  const addToHeart = (product) => {
    setHeartItems(prev =>
      prev.some(item => item.id === product.id)
        ? prev.filter(item => item.id !== product.id)
        : [...prev, product]   // quantity qo'shish shart emas
    )
  }

  // Heartdan o'chirish (remove)
  const removeFromHeart = (id) => {
    setHeartItems(prev => prev.filter(item => item.id !== id))
  }

  // Savatdan o'chirish
  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id))
  }

  // Savatda quantity o'zgartirish
  const updateQuantity = (id, delta) => {
    setCartItems(prev =>
      prev.map(item => 
        item.id === id 
        ? {...item, quantity: Math.max(1, item.quantity + delta)}
        : item
      )
    )
  }

  return (
    <>
      <BrowserRouter>
        <Navbar 
          cartCount={cartItems.reduce((sum, i) => sum + i.quantity, 0)} 
          heartCount={heartItems.length} 
        />
        <Routes>
          <Route 
            path='/' 
            element={
              <Home 
                addToCart={addToCart} 
                addToHeart={addToHeart}
                heartItems={heartItems}  // Product.jsx da heartItems kerak
              />
            } 
          />
          <Route path='/user' element={<User/>} />
          <Route 
            path='/heart' 
            element={
              <Heart
                heartItems={heartItems}
                addToCart={addToCart}        // Savatga qo'shish uchun
                removeFromHeart={removeFromHeart}  // Heartdan o'chirish uchun
              />
            } 
          />
          <Route 
            path='/cart' 
            element={
              <Cart 
                cartItems={cartItems}
                removeFromCart={removeFromCart}
                updateQuantity={updateQuantity}
              />
            } 
          />
          <Route path='/product/:id' element={<SinglePage/>} />
        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App