import React from 'react'
import './Pages.css'
import { NavLink } from 'react-router-dom'
import { RiDeleteBin6Fill } from 'react-icons/ri'
import { IoIosCard } from 'react-icons/io'
import { useTranslation } from 'react-i18next'

function Cart({ cartItems, removeFromCart, updateQuantity }) {
  const { t } = useTranslation()

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className='pages'>
        <div className="cart">
          <img
            src="https://uzum.uz/static/img/shopocat.490a4a1.png"
            alt="empty-cart"
          />
          <h1>{t('cart.empty_title')}</h1>
          <p>{t('cart.empty_desc')}</p>
          <NavLink to="/">
            <button>{t('cart.home_btn')}</button>
          </NavLink>
        </div>
      </div>
    )
  }

  return (
    <div className="cart__main">
      <h1>
        {t('cart.items_count', {
          count: cartItems.reduce((sum, item) => sum + item.quantity, 0)
        })}
      </h1>

      <div className="cart__container">
        <div className="cart__box">
          {cartItems.map((item) => (
            <div className="cart__item" key={item.id}>
              <img src={item.img} alt={item.desc} />

              <div className="item__data">
                <p>{item.desc}</p>
                <div className="quantity">
                  <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                </div>
              </div>

              <div className="item2">
                <button onClick={() => removeFromCart(item.id)} className="del">
                  <RiDeleteBin6Fill />
                  {t('cart.delete')}
                </button>

                <p className="price">
                  {(item.price * item.quantity).toLocaleString()} {t('cart.currency')}{' '}
                  <IoIosCard />
                </p>

                <p className="without__card">
                  {t('cart.without_card')}{' '}
                  {(item.price * item.quantity).toLocaleString()} {t('cart.currency')}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="cart__price">
          <h2 className="cart__summary-title">{t('cart.order_title')}</h2>

          <div className="cart__summary-row">
            <span>{t('cart.products')}</span>
            <span>{cartItems.length}</span>
          </div>

          <div className="cart__summary-row">
            <span>{t('cart.total')}</span>
            <span>{total.toLocaleString()} {t('cart.currency')}</span>
          </div>

          <hr />

          <div className="cart__summary-row">
            <strong>{t('cart.payment')}</strong>
            <strong className="cart__summary-total">
              {total.toLocaleString()} {t('cart.currency')}
            </strong>
          </div>

          <button className="cart__btn">{t('cart.checkout_btn')}</button>
        </div>
      </div>
    </div>
  )
}

export default Cart
