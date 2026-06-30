import React, { useEffect, useRef, useState } from "react";
import "./Navbar.css";
import { FaBars } from "react-icons/fa";
import { IoBagOutline, IoSearchOutline } from "react-icons/io5";
import { CiHeart, CiUser } from "react-icons/ci";
import { MdOutlineManageSearch } from "react-icons/md";
import { NavLink, useNavigate } from "react-router-dom";
import User from "../../pages/User";
import Katalog from "../katalog/Katalog";
import { IoIosArrowDown, IoMdClose } from "react-icons/io";
import { data } from "../../static/Static";
import { useTranslation } from "react-i18next";
import { HiOutlineLocationMarker } from "react-icons/hi";

function Navbar({ cartCount = 0 }) {
  const { t, i18n } = useTranslation();
  const [modal, setModal] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef(null);

  const changeLanguage = (e) => {
    const lang = e.target.value;
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.trim().length > 0) {
      const filtered = data.filter(
        (item) =>
          item.desc.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(filtered.slice(0, 6));
      setShowDropdown(true);
    } else {
      setSearchResults([]);
      setShowDropdown(false);
    }
  };

  const handleSearchSubmit = () => {
    if (searchResults.length > 0) {
      navigate(`/product/${searchResults[0].id}`);
      setShowDropdown(false);
    }
  };

  const handleKeydown = (e) => {
    if (e.key === "Enter") {
      handleSearchSubmit();
    }
    if (e.key === "Escape") {
      setShowDropdown(false);
    }
  };

  useEffect(() => {
    const handleClickOutsida = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutsida);
    return () => document.removeEventListener("mousedown", handleClickOutsida);
  }, []);

  const handleSelectResult = (item) => {
    setSearchQuery(item.desc);
    setShowDropdown(false);
    navigate(`/product/${item.id}`);
  };

  return (
    <>
      <div className="navbar">
          <div className="navIn">
            <div className="nav__left">
              <div className="loc">
                <HiOutlineLocationMarker />
                <select>
                  <option>
                    Toshkent
                  </option>
              </select>
              </div>
          <NavLink to=''>Topshirish punktlari</NavLink>
        </div>
        <div className="nav__right">
          <NavLink className='activ'>Sotuvchi bo‘lish</NavLink>
          <NavLink className='activ'>Topshirish punktini ochish</NavLink>
          <NavLink>Savol-javob</NavLink>
          <NavLink>Buyurtmalarim</NavLink>

          {/* Til tanlash select */}
          <select
            className="lang__select"
            onChange={changeLanguage}
            value={i18n.language}
          >
            <option value="uz">O'zbekcha</option>
            <option value="ru"> Русский</option>
            <option value="en"> English</option>
          </select>
        </div>
          </div>
      </div>

      <nav>
        <div className="navbar__top">
          <NavLink to="/">
            <div className="nav__logo">
              <img
                src="https://uzum.com/images/services/market.png"
                alt="logo"
              />
              <h2>uzum market</h2>
            </div>
          </NavLink>

          <button onClick={toggleModal} className="nav__btn">
            <span>
              {isOpen ? <IoMdClose className="katalog__close" /> : <FaBars />}
            </span>
            {t("navbar.catalog")}
          </button>

          <NavLink to='https://apps.apple.com/us/app/uzum-market-online-marketplace/id1640483056' target="_blank">
            <button className="media__btn">{t("navbar.download")}</button>
          </NavLink>

          {isOpen && <Katalog />}

          <div className="nav__Search" ref={searchRef}>
            <input
              type="search"
              placeholder={t("navbar.search_placeholder")}
              className="search"
              value={searchQuery}
              onChange={handleSearch}
              onKeyDown={handleKeydown}
              onFocus={() => searchQuery && setShowDropdown(true)}
            />
            <button onClick={handleSearchSubmit} className="search__btn">
              <IoSearchOutline />
            </button>

            {showDropdown && searchResults.length > 0 && (
              <div className="search__dropdown">
                {searchResults.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleSelectResult(item)}
                    className="drop__item"
                  >
                    <img width={50} src={item.img} alt="" />
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          

          <NavLink to="/user">
            <span className="nav__page" onClick={() => setModal(true)}>
              <CiUser />
              <span>{t("navbar.login")}</span>
            </span>
          </NavLink>

          <NavLink to="/heart">
            <span className="nav__page1">
              <CiHeart />
              <span>{t("navbar.favorites")}</span>
            </span>
          </NavLink>

          <NavLink to="/cart">
            <span style={{ position: "relative" }} className="nav__page">
              <IoBagOutline />
              {cartCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-6px",
                    right: "-8px",
                    background: "#ff4d4d",
                    color: "#fff",
                    borderRadius: "50%",
                    width: "18px",
                    height: "18px",
                    fontSize: "11px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "bold",
                  }}
                >
                  {cartCount}
                </span>
              )}
              <span>{t("navbar.cart")}</span>
            </span>
          </NavLink>

          <div className="modal__search">
            <span>
              <IoSearchOutline />
            </span>
            <input
              type="search"
              placeholder={t("navbar.search_placeholder")}
            />
          </div>
        </div>
        <div className="navbar__bottom">
          <span>
            <img
              src="https://static.uzum.uz/static/promo_images/31d71ba0-d184-41ee-888f-a369c3388179"
              alt="img"
            />
            {t("navbar_bottom.summer_sale")}
          </span>
          <span>
            <img
              src="https://static.uzum.uz/static/promo_images/67a3f24c-26d4-4fbb-adcf-ef3181707132"
              alt="img"
            />
            {t("navbar_bottom.football")}
          </span>
          <span>
            <img src="https://static.uzum.uz/banners/feshn202.png" alt="img" />
            {t("navbar_bottom.summer_collection")}
          </span>
          <span>
            <img src="https://static.uzum.uz/baner/gnc1405.png" alt="img" />
            {t("navbar_bottom.low_price")}
          </span>
          <span>
            <img
              src="https://static.uzum.uz/banners/krasotakatalog.jpg"
              alt="img"
            />
            {t("navbar_bottom.beauty")}
          </span>
          <p>{t("navbar_bottom.furniture")}</p>
          <p>{t("navbar_bottom.tourism")}</p>
          <p>{t("navbar_bottom.electronics")}</p>
          <p onClick={toggleModal}>
            {t("navbar_bottom.more")} <IoIosArrowDown />
          </p>
        </div>

        {/* modal navbar */}
        <div className="nav__modal">
          <NavLink to="/" className="modal__page">
            <CiUser />
            <span>{t("navbar.home")}</span>
          </NavLink>
          <span className="modal__page" onClick={toggleModal}>
            <MdOutlineManageSearch />
            <span>{t("navbar.catalog")}</span>
          </span>
          <NavLink to="/cart" className="modal__page">
            <IoBagOutline />
            <span>{t("navbar.cart")}</span>
          </NavLink>
          <NavLink to="heart" className="modal__page">
            <CiHeart />
            <span>{t("navbar.favorites")}</span>
          </NavLink>
          <span className="modal__page">
            <CiUser />
            <span>{t("navbar.cabinet")}</span>
          </span>
        </div>

        {modal && (
          <div className="pages">
            <div className="modal__overlay" onClick={() => setModal(false)}>
              <div className="modal" onClick={(e) => e.stopPropagation()}>
                <button
                  className="modal__close"
                  onClick={() => setModal(false)}
                >
                  ✕
                </button>

                <div className="modal__logo">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/8/8c/Uzum_logo.png"
                    alt="Uzum ID"
                  />
                  ID
                </div>

                <h2>{t("auth.title")}</h2>

                <input type="text" placeholder={t("auth.phone_placeholder")} />

                <button className="modal__btn">{t("auth.get_code")}</button>

                <p className="modal__text">
                  {t("auth.agreement")}
                </p>

                <a href="/">{t("auth.what_is_uzum_id")}</a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

export default Navbar;
