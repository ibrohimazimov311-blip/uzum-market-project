import React from 'react'
import './Pages.css'
import { NavLink } from 'react-router-dom'
import { FaCreditCard, FaHeart, FaStar } from 'react-icons/fa'
import { TbShoppingBagPlus } from 'react-icons/tb'
import { useTranslation } from 'react-i18next'

function Heart({ heartItems, addToCart, removeFromHeart }) {
  const { t } = useTranslation()

  if (!heartItems || heartItems.length === 0) {
    return (
      <div className='pages'>
        <div className="heart">
          <img src="https://uzum.uz/static/img/hearts.cf414be.png" alt="img" />
          <h1>{t('heart.empty_title')}</h1>
          <p>{t('heart.empty_desc')}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="heartProducts">
      {heartItems.map((item) => (
        <div className="heartCard" key={item.id}>
          <div className="heartImage">
            <NavLink to={`/product/${item.id}`}>
              <img src={item.img} alt={item.desc} />
            </NavLink>
            <div className="heartBtn" onClick={() => removeFromHeart(item.id)}>
              <FaHeart style={{ color: '#7000ff' }} />
            </div>
          </div>

          <div className="heartInfo">
            <h2>
              {item.price}
              <FaCreditCard />
            </h2>

            <p className="heartOldPrice">{item.old__price}</p>

            <mark>
              {item.mark} {t('heart.per_month')}
            </mark>

            <p className="heartDesc">{item.desc}</p>

            <small>
              <FaStar className="heartStar" />
              {item.sharh} (3937 {t('heart.reviews')})
            </small>

            <button className="heartAddBtn" onClick={() => addToCart(item)}>
              <TbShoppingBagPlus />
              {t('heart.add_to_cart')}
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Heart
