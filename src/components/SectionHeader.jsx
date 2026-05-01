const SectionHeader = ({ eyebrow, title, subtitle, center = false }) => {
  return (
    <div className={`section-header ${center ? 'center' : ''}`} data-aos="fade-up">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  )
}

export default SectionHeader

