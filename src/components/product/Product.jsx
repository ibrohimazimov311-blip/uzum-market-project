import React, { useState } from 'react'
import './Product.css'
import { IoIosArrowForward } from 'react-icons/io'
import { FaCreditCard, FaHeart, FaRegHeart, FaStar } from 'react-icons/fa'
import { TbShoppingBagPlus } from 'react-icons/tb'
import { data } from '../../static/Static'
import { NavLink } from 'react-router-dom'

function Product({ addToCart, addToHeart }) {
    const [addIds, setAddIds] = useState([])
    const [addHeart, setAddHeart] = useState([])
    

    const handleAddCart = (item) => {
        addToCart(item)
        setAddIds(prev => [...prev, item.id])
        setTimeout(() => {
            setAddIds(prev => prev.filter(id => id !== item.id))
        }, 1500)
    }

    const hendleAddHeart = (item) => {
    addToHeart(item)

    setAddHeart(prev =>
        prev.includes(item.id)
            ? prev.filter(id => id !== item.id)
            : [...prev, item.id]
    )
}

    return (
        <div className='product'>
            <h1 className='headline'>Mashhur <IoIosArrowForward /></h1>
            <div className="product__main">
                {data.map((i) => {
                    const isAdded = addIds.includes(i.id)
                    const isHeart = addHeart.includes(i.id)
                    return (
                        <div className="product__card">
                            <div className="pro__img">
                                <NavLink to={`/product/${i.id}`}>
                                    <img src={i.img} alt="img" />
                                </NavLink>
                                <div onClick={()=> hendleAddHeart(i)} className='heart__btn'>
                                    {
                                        isHeart ? <FaHeart style={{color: '#7000ff'}} /> : <FaRegHeart />
                                    }
                                </div>
                            </div>

                            <div className="pro__text">
                                <h2>{i.price} <FaCreditCard /></h2>
                                <p className='old'>{i.old__price}</p>
                                <mark>{i.mark} so'm/oyiga</mark>
                                <p className='desc'> {i.desc} </p>
                                <small><FaStar className='star' />{i.sharh} (3937 sharhlar)</small>

                                <button className={`pro__btn ${isAdded ? 'added' : ''}`}
                                    onClick={() => handleAddCart(i)}
                                >
                                    {
                                        isAdded
                                            ? <> Qo'shildi </>
                                            : <> <TbShoppingBagPlus /> {i.button} </>
                                    }
                                </button>
                            </div>
                        </div>
                    )

                })}

            </div>
        </div>
    )
}

export default Product
