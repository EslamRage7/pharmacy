import SectionHeader from '../components/SectionHeader'
import { videos } from '../assets/siteData'
import { FaCirclePlay, FaInstagram } from 'react-icons/fa6'

const VideosSection = () => {
  const featuredVideos = videos.slice(0, 3)

  return (
    <section id="videos" className="videos-section section-space">
      <div className="container">
        <SectionHeader
          center
          eyebrow="Video Library"
          title="Expert Tips and Home Routines"
          subtitle="Short educational videos that support your therapy journey between sessions."
        />

        <div className="videos-grid">
          {featuredVideos.map((video, index) => (
            <article key={video.title} className="video-card" data-aos="zoom-in-up" data-aos-delay={index * 80}>
              <div className="video-thumb">
                <FaCirclePlay />
                <span>{video.duration}</span>
              </div>
              <h3>{video.title}</h3>
            </article>
          ))}
        </div>

        <a
          className="videos-more-link"
          href="https://www.instagram.com/"
          target="_blank"
          rel="noreferrer"
          data-aos="fade-up"
        >
          <FaInstagram />
          See More Videos on Instagram
        </a>
      </div>
    </section>
  )
}

export default VideosSection
