import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// HeroSlider — full-width rounded slider, no text overlay (text is above in Home.jsx like Miniture)
const HeroSlider = () => {
  const slides = [
    { id: 1, image: '/hero1.jpg', alt: 'Hero slide 1' },
    { id: 2, image: '/hero2.jpg', alt: 'Hero slide 2' },
    { id: 3, image: '/hero3.jpg', alt: 'Hero slide 3' },
  ];

  return (
    <div className="relative">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{ delay: 7000, disableOnInteraction: false }}
        pagination={{ clickable: true, el: '.hero-dots' }}
        navigation={{ prevEl: '.hero-prev', nextEl: '.hero-next' }}
        loop
        className="rounded-[20px] overflow-hidden"
        style={{ height: 'clamp(300px, 45vw, 650px)' }}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <img
              src={slide.image}
              alt={slide.alt}
              className="w-full h-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Prev button */}
      <button
        className="hero-prev absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow transition hidden md:flex"
        aria-label="Previous"
      >
        <svg viewBox="0 0 21 20" stroke="currentColor" fill="none" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 10H3M3 10l5.833 5.833M3 10l5.833-5.833" />
        </svg>
      </button>

      {/* Next button */}
      <button
        className="hero-next absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow transition hidden md:flex"
        aria-label="Next"
      >
        <svg viewBox="0 0 21 20" stroke="currentColor" fill="none" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h15M18 10l-5.833-5.833M18 10l-5.833 5.833" />
        </svg>
      </button>

      {/* Dots */}
      <div className="hero-dots absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2" />
    </div>
  );
};

export default HeroSlider;
