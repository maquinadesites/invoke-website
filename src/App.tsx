import Header from './components/Header'
import Hero from './components/sections/Hero'
import Features from './components/sections/Features'
import HowItWorks from './components/sections/HowItWorks'
import Capabilities from './components/sections/Capabilities'
import Integrations from './components/sections/Integrations'
import CTA from './components/sections/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen w-full bg-black overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Capabilities />
        <Integrations />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
