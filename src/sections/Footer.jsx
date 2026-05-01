import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa6'

const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com/flexcare.clinic', icon: FaInstagram },
  { label: 'Facebook', href: 'https://facebook.com/flexcare.clinic', icon: FaFacebookF },
  { label: 'WhatsApp', href: 'https://wa.me/201017893402', icon: FaWhatsapp },
]

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <h3>FlexCare Clinic</h3>
          <p>Premium physiotherapy care for healthier movement and stronger living.</p>
        </div>

        <div className="footer-socials" aria-label="Social links">
          {socialLinks.map((item) => (
            <a key={item.label} href={item.href} target="_blank" rel="noreferrer" aria-label={item.label} title={item.label}>
              <item.icon />
            </a>
          ))}
        </div>

        <p>© {new Date().getFullYear()} FlexCare. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
