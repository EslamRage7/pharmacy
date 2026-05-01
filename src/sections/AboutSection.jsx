import SectionHeader from '../components/SectionHeader'
import { FaCircleCheck, FaUserDoctor, FaWaveSquare } from 'react-icons/fa6'

const AboutSection = () => {
  return (
    <section id="about" className="about-section section-space">
      <div className="container about-grid">
        <div className="about-visual" data-aos="fade-up-right">
          <div className="about-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=900&q=80"
              alt="Physiotherapist"
            />
          </div>

          <div className="about-floating-card">
            <FaWaveSquare />
            <div>
              <h4>Recovery Score</h4>
              <p>Data-driven progress tracking every session.</p>
            </div>
          </div>
        </div>

        <div className="about-content" data-aos="fade-up-left">
          <SectionHeader
            eyebrow="About Clinic"
            title="A Modern Rehab Experience Built Around You"
            subtitle="We combine clinical precision, human care, and modern tools to help you recover with confidence."
          />

          <div className="about-points">
            <article>
              <FaUserDoctor />
              <div>
                <h3>Specialized Team</h3>
                <p>Experienced therapists with focused expertise in sports and musculoskeletal rehab.</p>
              </div>
            </article>

            <article>
              <FaCircleCheck />
              <div>
                <h3>Personalized Treatment</h3>
                <p>Every plan is tailored after a full movement and pain assessment, not generic templates.</p>
              </div>
            </article>

            <article>
              <FaCircleCheck />
              <div>
                <h3>Premium Environment</h3>
                <p>Calm, modern spaces designed to make recovery sessions comfortable and motivating.</p>
              </div>
            </article>
          </div>

          <div className="about-metrics">
            <div>
              <h4>8,000+</h4>
              <p>Successful Cases</p>
            </div>
            <div>
              <h4>12+</h4>
              <p>Years of Practice</p>
            </div>
            <div>
              <h4>4.9/5</h4>
              <p>Patient Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
