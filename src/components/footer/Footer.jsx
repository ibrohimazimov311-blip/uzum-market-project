import React from "react";
import "./Footer.css";
import { GrApple } from "react-icons/gr";
import { FaFacebookF, FaGooglePlay, FaYoutube } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io";
import { RiTelegram2Fill } from "react-icons/ri";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer__top">

        <div className="footer__item">
          <h3>{t("footer.about_us")}</h3>
          <a href="https://uzum.uz/uz/about/delivery-points">{t("footer.delivery_points")}</a>
          <a href="https://uzum.uz/uz/about/careers">{t("footer.careers")}</a>
        </div>

        <div className="footer__item">
          <h3>{t("footer.for_users")}</h3>
          <a href="/">{t("footer.contact_us")}</a>
          <a href="/">{t("footer.faq")}</a>
        </div>

        <div className="footer__item">
          <h3>{t("footer.for_business")}</h3>
          <a href="https://seller.uzum.uz/">{t("footer.sell_on_uzum")}</a>
          <a href="https://seller.uzum.uz/seller/signin">{t("footer.seller_cabinet")}</a>
          <a href="https://promo.uzum.uz/uz/promo/pvz">{t("footer.open_pickup")}</a>
        </div>

        <div className="footer__item">
          <h3>{t("footer.download_app")}</h3>
          <div className="footer__apps">
            <NavLink to='https://apps.apple.com/ru/app/uzum-market-%D0%BE%D0%BD%D0%BB%D0%B0%D0%B9%D0%BD-%D0%BC%D0%B0%D1%80%D0%BA%D0%B5%D1%82%D0%BF%D0%BB%D0%B5%D0%B9%D1%81/id1640483056' target='_blank'>
              <GrApple style={{ fontSize: '20px' }} /> App Store
            </NavLink>
            <NavLink target="_blank" to='https://play.google.com/store/apps/details?id=uz.uzum.app'>
              <FaGooglePlay style={{ fontSize: '20px', color: '#00bfff' }} /> Google Play
            </NavLink>
          </div>

          <div className="footer__social">
            <h3>{t("footer.social_title")}</h3>
            <div className="media">
              <NavLink to='https://www.instagram.com/uzum.market' target="_blank" className="instagram">
                <IoLogoInstagram />
              </NavLink>
              <NavLink to='https://t.me/uzum_market' target="_blank" className="telegram">
                <RiTelegram2Fill />
              </NavLink>
              <NavLink to='https://www.facebook.com/uzummarket' target="_blank" className="facebook">
                <FaFacebookF />
              </NavLink>
              <NavLink target="_blank" to='https://www.youtube.com/channel/UCY3nNF2MUDKHrELA6LzbnHA' className="youtube">
                <FaYoutube />
              </NavLink>
            </div>
          </div>
        </div>

      </div>

      <hr />

      <div className="footer__bottom">
        <div className="footer__socials">
          <a href="#">{t("footer.privacy")}</a>
          <a href="#">{t("footer.user_agreement")}</a>
          <a href="#">{t("footer.data_policy")} «UZUM MARKET» MCHJ XK</a>
        </div>
        <p>{t("footer.copyright")}</p>
      </div>
    </footer>
  );
}

export default Footer;
