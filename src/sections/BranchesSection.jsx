import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import SectionHeader from '../components/SectionHeader'
import { branches } from '../assets/siteData'
import { FaLocationDot, FaPhone, FaClock } from 'react-icons/fa6'

const BranchesSection = () => {
  return (
    <section id="branches" className="branches-section section-space">
      <div className="container">
        <SectionHeader center eyebrow="Our Branches" title="Accessible Care Across Cairo" subtitle="Visit the nearest branch and get the same premium physiotherapy experience." />
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{ 0: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
        >
          {branches.map((branch) => (
            <SwiperSlide key={branch.name}>
              <article className="branch-card" data-aos="fade-up">
                <h3>{branch.name}</h3>
                <p><FaLocationDot /> {branch.address}</p>
                <p><FaPhone /> {branch.phone}</p>
                <p><FaClock /> {branch.hours}</p>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default BranchesSection

