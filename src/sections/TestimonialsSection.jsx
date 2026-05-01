import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import SectionHeader from '../components/SectionHeader'
import { testimonials } from '../assets/siteData'
import { FaStar } from 'react-icons/fa6'

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="testimonials-section section-space">
      <div className="container">
        <SectionHeader center eyebrow="Patient Stories" title="Real Transformations, Trusted Results" subtitle="Patient feedback that reflects our commitment to world-class physiotherapy care." />
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          autoplay={{ delay: 2800, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{ 0: { slidesPerView: 1 }, 992: { slidesPerView: 2 } }}
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.name}>
              <article className="testimonial-card" data-aos="flip-left">
                <div className="testimonial-head">
                  <img src={`https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(item.name)}`} alt={item.name} />
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.role}</p>
                  </div>
                </div>
                <p className="review">"{item.review}"</p>
                <div className="stars">
                  {Array.from({ length: item.rating }).map((_, i) => <FaStar key={i} />)}
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default TestimonialsSection

