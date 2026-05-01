import { useEffect, useState } from 'react'

const Loader = ({ loading }) => {
  const [shouldRender, setShouldRender] = useState(loading)

  useEffect(() => {
    if (loading) {
      setShouldRender(true)
      return
    }

    const timer = setTimeout(() => setShouldRender(false), 650)
    return () => clearTimeout(timer)
  }, [loading])

  if (!shouldRender) return null

  return (
    <div className={`loader-wrap ${loading ? 'show' : 'hide'}`} role="status" aria-live="polite">
      <div className="loader-brand">FlexCare</div>
      <div className="loader-orbit">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <p>Preparing a premium care experience...</p>
    </div>
  )
}

export default Loader
