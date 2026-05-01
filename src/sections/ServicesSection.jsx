import SectionHeader from '../components/SectionHeader'
import { services } from '../assets/siteData'
import * as FaIcons from 'react-icons/fa6'

const ServicesSection = () => {
  return (
    <section id="services" className="services-section section-space">
      <div className="container">
        <SectionHeader center eyebrow="Our Services" title="Comprehensive Physiotherapy Programs" subtitle="Specialized therapy services designed for lasting recovery and peak movement." />
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = FaIcons[service.icon] || FaIcons.FaStethoscope
            return (
              <article key={service.title} className="service-card" data-aos="fade-up" data-aos-delay={index * 70}>
                <span className="icon-wrap"><Icon /></span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
