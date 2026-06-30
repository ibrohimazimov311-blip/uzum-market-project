import React, { useState } from 'react'
import './SinglePage.css'
import { NavLink, useParams } from 'react-router-dom'
import {data} from '../../static/Static'
import { IoCheckmarkSharp, IoStar, IoStarHalf, IoWallet } from 'react-icons/io5'
import { FaRegHeart } from 'react-icons/fa'
import { BsHandbag } from 'react-icons/bs'
import { SiVisa } from 'react-icons/si'

function SinglePage() {
  const {id} = useParams()

  const price = 40272000;

  const [month, setMonth] = useState(24);

  const product = data.find((p) => p.id === parseInt(id))
  if(!product) {
    return (
        <div>
            <h1>Maxsulot topilmadi!</h1>
            <NavLink to='/'>Go Home</NavLink>
        </div>
    )
  }

  return (
    <div className='singlePage'>
      {/* <NavLink to='/'>Go Home</NavLink> */}

      <div className="singleCard">
        <p className='desc'> {product.desc} </p>
        <div className="star">
            <div className='stars'>
                <IoStar />
                <IoStar />
                <IoStar />
                <IoStar />
                <IoStarHalf />
            </div>
            <p className='sharh'> {product.sharh} (1390 sharh) </p>
        </div>
        
        <div className="singleContent">
          <div className="card__item1">
            <img src={product.img} alt="img" />
          </div>
          <div className="card__item2">
              <div>
                <div className='card__content'>
                  <h1> {product.price} so'm </h1>
                  <p className='card__desc'>Uzum kartasiz Uzum 340 000 so`m</p>
                  
                  


                  <div className="installment">
                    <div className="months">
                      <button
                        className={month === 24 ? "active" : ""}
                        onClick={() => setMonth(24)}
                      >
                        24 oy
                      </button>

                      <button
                        className={month === 12 ? "active" : ""}
                        onClick={() => setMonth(12)}
                      >
                        12 oy
                      </button>

                      <button
                        className={month === 6 ? "active" : ""}
                        onClick={() => setMonth(6)}
                      >
                        6 oy
                      </button>

                      <button
                        className={month === 3 ? "active" : ""}
                        onClick={() => setMonth(3)}
                      >
                        3 oy
                      </button>
                    </div>

                    <h3>
                      <span>{Math.floor(price / month).toLocaleString()} so'm</span>
                      {" × "}
                      {month} oy
                    </h3>
                  </div>


                  <div className="btn__content">
                    <button>1 ta klikda xarid qilish</button>
                    <button><FaRegHeart /></button>
                  </div>

                  <button className='cart__btn'>Savatga qo'shish  <br /><span>Ertaga yetkazib beramiz</span></button>

                  
                  <div className="checkMark">
                    <div className="checkBg">
                      <IoCheckmarkSharp />
                    </div>
                    10 dona xarid qilish mumkin
                  </div>

                  <div className="cart1">
                    <div className="cartBg">
                      <BsHandbag className='cartL' />
                      <IoCheckmarkSharp className='tick' />
                    </div>
                    Bu haftada 534 kishi sotib oldi
                  </div>
              </div>
              </div>

              <div className="tomorrowContent">
                <h1>Ertaga yetkazib beramiz</h1>
                <p>Topshirish punktiga yoki kuryer orqali</p>
              </div>

              

              <div className="payment">
                <div className="payment__top">
                  <h3>Qulay usulda xavfsiz to'lov</h3>
                  <p>Karta orqali, naqd pulda yoki bo'lib to'lang</p>

                  <div className="payment__cards">
                    <img src="https://bank.uz/upload/iblock/4cb/2q9uyqhuzg92fep7r5cfd9utl4wgdcus.png" alt=""  />
                    <img src="https://anderbot.com/wp-content/uploads/2026/01/Uzum-Bank-onlajn-Uzbekistan.png" alt="" className='img' />
                    <img src="https://uzum.com/images/services/nasiya.png" alt="" className='img' />
                    <img src="https://cdn-icons-png.flaticon.com/512/10149/10149443.png" alt="" className='img' />
                    <img src="https://kapitalbank.uz/upload/iblock/8a6/system_humo_c.png" alt="" />
                    <img src="https://newuu.uz/thumb/view/w/200/h/200/src/uploads/partners/5807158a6befa7fa6eba1a7ea2602008.png?ver=2" alt="" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Visa_Inc._logo_%282021%E2%80%93present%29.svg/3840px-Visa_Inc._logo_%282021%E2%80%93present%29.svg.png" alt="" />
                    <img src="https://download.logo.wine/logo/Mastercard/Mastercard-Logo.wine.png" alt="" />
                  </div>
                </div>

                <hr />

                <div className="payment__bottom">
                  <h3>Qaytarish oson va tez</h3>
                  <p>
                    Tovarlarni 10 kun ichida qabul qilamiz va darhol pulini
                    qaytaramiz. <span>Batafsil</span>
                  </p>
                </div>
              </div>



          </div>
        </div>
      </div>

    </div>
  )
}

export default SinglePage
