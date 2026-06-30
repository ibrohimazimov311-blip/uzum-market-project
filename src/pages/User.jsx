import React, { useState } from 'react'
import './Pages.css'
import { IoMdClose } from 'react-icons/io'
function User() {
  const [ modal, setModal ] = useState(false)
  return (
    <div className='pages'>
         <div
          className="modal__overlay"
          onClick={() => setModal(false)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              className="modal__close"
              onClick={() => setModal(false)}
              href='/'
            >
              <IoMdClose />
            </a>

            <div className="modal__logo">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/8/8c/Uzum_logo.png"
                alt="Uzum ID"
              />
              ID
            </div>

            <h2>Uzum Market'ga kirish</h2>

            <input
              type="text"
              placeholder="+998 00 000-00-00"
            />

            <button className="modal__btn">
              Kodni olish
            </button>

            <p className="modal__text">
              Davom etgan holda men <br /><span> shaxsiy ma'lumotlarni qayta
              ishlash siyosatiga rozilik <br />  bildiraman va Uzum ID
              ommaviy oferta bilan rozi <br /> bo'laman</span>
            </p>

            <a href="/">Uzum ID nima?</a>
          </div>
        </div>
    </div>
  )
}

export default User
