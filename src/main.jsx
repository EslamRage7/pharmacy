import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

import './styles/base/base.css'
import './styles/components/components.css'
import './styles/sections/hero.css'
import './styles/sections/about.css'
import './styles/sections/services-features.css'
import './styles/sections/sliders.css'
import './styles/sections/features.css'
import './styles/sections/contact.css'
import './styles/sections/footer.css'
import './styles/responsive.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
