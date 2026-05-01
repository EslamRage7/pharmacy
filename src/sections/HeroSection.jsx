import { useMemo, useState } from 'react'
import bg1 from '../assets/bg-1.mp4'
import bg2 from '../assets/bg-2.mp4'
import bg3 from '../assets/bg-3.mp4'

const heroSlides = [
  {
    video: bg1,
    chip: 'Elite Recovery Programs',
    title: 'Recover Strong. Return Confident.',
    text: 'From acute pain to full performance, we build a recovery roadmap tailored to your exact condition.',
    stats: [
      { value: '12+', label: 'Years Clinical Practice' },
      { value: '8k+', label: 'Patients Recovered' },
      { value: '96%', label: 'Satisfaction Rate' },
    ],
  },
  {
    video: bg2,
    chip: 'Sports Performance Rehab',
    title: 'Precision Therapy for Active Lives.',
    text: 'Athlete or not, our movement-first protocols help you heal faster, move cleaner, and prevent re-injury.',
    stats: [
      { value: '320+', label: 'Athletes Supported' },
      { value: '4.9', label: 'Average Review Score' },
      { value: '45m', label: 'Focused Sessions' },
    ],
  },
  {
    video: bg3,
    chip: 'Modern Physiotherapy Clinic',
    title: 'Where Medical Expertise Meets Premium Care.',
    text: 'A calm, modern environment with advanced equipment and hands-on specialists committed to real outcomes.',
    stats: [
      { value: '3', label: 'Smart Branches' },
      { value: '24h', label: 'Fast Appointment Response' },
      { value: '1:1', label: 'Personalized Treatment' },
    ],
  },
]

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [frontLayer, setFrontLayer] = useState(0)

  const layers = useMemo(() => [0, 1].map(() => ({ src: heroSlides[0].video })), [])
  const [videoLayers, setVideoLayers] = useState(layers)

  const handleVideoEnd = () => {
    const nextIndex = (activeIndex + 1) % heroSlides.length
    const nextLayer = frontLayer === 0 ? 1 : 0

    setVideoLayers((prev) => {
      const updated = [...prev]
      updated[nextLayer] = { src: heroSlides[nextIndex].video }
      return updated
    })

    setFrontLayer(nextLayer)
    setActiveIndex(nextIndex)
  }

  const slide = heroSlides[activeIndex]

  return (
    <section id="home" className="hero-section">
      <video
        className={`hero-bg-video ${frontLayer === 0 ? 'is-front' : ''}`}
        autoPlay
        muted
        playsInline
        onEnded={frontLayer === 0 ? handleVideoEnd : undefined}
        src={videoLayers[0].src}
      />

      <video
        className={`hero-bg-video ${frontLayer === 1 ? 'is-front' : ''}`}
        autoPlay
        muted
        playsInline
        onEnded={frontLayer === 1 ? handleVideoEnd : undefined}
        src={videoLayers[1].src}
      />

      <div className="hero-overlay"></div>

      <div className="container hero-grid">
        <div className="hero-content" data-aos="fade-up">
          <span key={`chip-${activeIndex}`} className="hero-chip">{slide.chip}</span>
          <h1 key={`title-${activeIndex}`} className="hero-copy hero-gradient-title">{slide.title}</h1>
          <p key={`text-${activeIndex}`} className="hero-copy hero-gradient-sub">{slide.text}</p>

          <div className="hero-actions">
            <a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
              Start Your Plan
            </a>
            <a className="ghost" href="#services" onClick={(e) => { e.preventDefault(); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }) }}>
              View Programs
            </a>
          </div>

          <div className="hero-stats">
            {slide.stats.map((item) => (
              <div key={item.label} className="hero-copy">
                <h3>{item.value}</h3>
                <p>{item.label}</p>
              </div>
            ))}
          </div>

          <div className="hero-video-dots" aria-label="Hero video playlist">
            {heroSlides.map((_, idx) => (
              <span key={idx} className={idx === activeIndex ? 'active' : ''}></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
