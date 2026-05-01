import SectionHeader from '../components/SectionHeader'
import { FaEnvelope, FaLocationDot, FaPhone, FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa6'

const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com/flexcare.clinic', icon: FaInstagram },
  { label: 'Facebook', href: 'https://facebook.com/flexcare.clinic', icon: FaFacebookF },
  { label: 'WhatsApp', href: 'https://wa.me/201017893402', icon: FaWhatsapp },
]

const ContactSection = () => {
  return (
    <section id="contact" className="contact-section section-space">
      <div className="container contact-grid">
        <div data-aos="fade-right">
          <SectionHeader eyebrow="Contact" title="Book Your Session Today" subtitle="Start your recovery with a professional assessment and custom treatment plan." />
          <ul className="contact-info">
            <li><FaPhone /> +20 101 789 3402</li>
            <li><FaEnvelope /> care@flexcare-clinic.com</li>
            <li><FaLocationDot /> Cairo, Egypt</li>
          </ul>

          <div className="contact-socials" aria-label="Social links">
            {socialLinks.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer" aria-label={item.label} title={item.label}>
                <item.icon />
              </a>
            ))}
          </div>
        </div>

        <form className="contact-form" data-aos="fade-left" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Full Name" required />
          <input type="tel" placeholder="Phone Number" required />
          <input type="email" placeholder="Email Address" required />
          <textarea rows="4" placeholder="Tell us about your condition" required></textarea>
          <button type="submit">Send Request</button>
        </form>
      </div>
    </section>
  )
}

export default ContactSection
