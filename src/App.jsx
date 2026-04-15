import Navbar from './components/Navbar/Navbar'
import Hero from './sections/Hero/Hero'
import About from './sections/About/About'
import Gallery from './sections/Gallery/Gallery'
import Services from './sections/Services/Services'
import Collaboration from './sections/Collaboration/Collaboration'
import Contact from './sections/Contact/Contact'
import Footer from './components/Footer/Footer'
import Cursor from './components/Cursor/Cursor'

function App() {
  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Services />
        <Collaboration />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
