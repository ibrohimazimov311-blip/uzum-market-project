

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

import './BannerSwiper.css'

function BannerSwiper() {
  return (
    <>
        <div className='banner__swiper'>
            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                loop={true}
                autoplay={{
                delay: 2500,
                disableOnInteraction: false,
                }}
                pagination={{
                clickable: true,
                }}
                navigation={true}
                modules={[Autoplay, Pagination, Navigation]}
                className="mySwiper"
            >
                <SwiperSlide>
                    <img src="https://images.uzum.uz/d8f8l1k9g1ktqmlr1kb0/main_page_banner.jpg" alt="img" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src="https://images.uzum.uz/d8abl2a1146tv0732d40/main_page_banner.jpg" alt="img" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src="https://images.uzum.uz/d8l9iu21146tv076t4u0/main_page_banner.jpg" alt="img" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src="https://images.uzum.uz/d8jv28q1146tv076brbg/main_page_banner.jpg" alt="img" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src="https://images.uzum.uz/d8ab80bsv8vo2t0hfq3g/main_page_banner.jpg" alt="img" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src="https://images.uzum.uz/d8jo8e21146tv07687qg/main_page_banner.jpg" alt="img" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src="https://images.uzum.uz/d8joc7a1146tv07688hg/main_page_banner.jpg" alt="img" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src="https://images.uzum.uz/d8evtu49g1ktqmlqvjlg/main_page_banner.jpg" alt="img" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src="https://images.uzum.uz/d8f00g3sv8vo2t0isrm0/main_page_banner.jpg" alt="img" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src="https://images.uzum.uz/d8jv3ejsv8vo2t0kp5l0/main_page_banner.jpg" alt="img" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src="https://images.uzum.uz/d8k0tos9g1ktqmlstjk0/main_page_banner.jpg" alt="img" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src="https://images.uzum.uz/d8joe0a1146tv07688tg/main_page_banner.jpg" alt="img" />
                </SwiperSlide>
            </Swiper>
        </div>


        <div className='banner__end'>
            <div className="card">
                <img src="https://static.uzum.uz/static/promo_images/756b6f56-9d2d-414c-a9d3-37d40d1c808b" alt="img" />
                <p>Onalar va bolalar uchun</p>
            </div>
            <div className="card">
                <img src="https://static.uzum.uz/static/promo_images/67a3f24c-26d4-4fbb-adcf-ef3181707132" alt="img" />
                <p>Futbol</p>
            </div>
            <div className="card">
                <img src="https://static.uzum.uz/static/promo_images/4f28d325-14b1-4ad4-b839-eb4509492cdd" alt="img" />
                <p>Zamonaviy bozor</p>
            </div>
            <div className="card">
                <img src="https://static.uzum.uz/static/promo_images/31d71ba0-d184-41ee-888f-a369c3388179" alt="img" />
                <p>Yozgi chegirmalar</p>
            </div>
        </div>
    </>
  )
}

export default BannerSwiper
