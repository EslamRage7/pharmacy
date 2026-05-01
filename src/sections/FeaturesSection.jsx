import SectionHeader from '../components/SectionHeader'
import { FaUserDoctor, FaMicroscope, FaShieldHeart, FaUserGroup } from 'react-icons/fa6'

const features = [
  { icon: FaUserDoctor, title: 'Senior Specialists', text: 'Highly experienced therapists focused on measurable outcomes.' },
  { icon: FaMicroscope, title: 'Evidence-Based Care', text: 'Assessment and treatment protocols aligned with modern medical standards.' },
  { icon: FaShieldHeart, title: 'Patient-Centered Plans', text: 'Every treatment path is personalized for your lifestyle and goals.' },
  { icon: FaUserGroup, title: 'Long-Term Support', text: 'Continuous follow-up to maintain recovery and prevent relapse.' },
]

const FeaturesSection = () => {
  return (
    <section id="features" className="features-section section-space">
      <div className="container">
        <SectionHeader center eyebrow="Why Choose Us" title="A High-End Clinical Experience" subtitle="Everything is designed to help you recover comfortably, safely, and faster." />
        <div className="features-grid">
          {features.map((item, index) => (
            <article key={item.title} className="feature-item" data-aos="fade-up" data-aos-delay={index * 90}>
              <item.icon />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection

