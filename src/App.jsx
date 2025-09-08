import * as React from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Menu from './components/Menu.jsx'
import Gallery from './components/Gallery.jsx'
import Access from './components/Access.jsx'
import Reserve from './components/Reserve.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Access />
        <Reserve />
      </main>
      <Footer />
    </div>
  )
}

export default App
