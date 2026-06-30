import React from 'react'
import BannerSwiper from '../components/bannerSwiper/BannerSwiper.jsx'
import Product from '../components/product/Product.jsx'


function Home({addToCart, addToHeart}) {
  return (
    <>
        <BannerSwiper/>
        <Product addToCart={addToCart} addToHeart={addToHeart} />
    </>
  )
}

export default Home
