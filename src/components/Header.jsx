import * as React from 'react';


const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <header className="site-header">
      <div className="container nav">
        <a href="#hero" className="logo" onClick={(e) => { e.preventDefault(); scrollToSection('hero') }}>
          川口バル
        </a>
        <nav>
          <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>お店紹介</a>
          <a href="#menu" onClick={(e) => { e.preventDefault(); scrollToSection('menu') }}>メニュー</a>
          <a href="#gallery" onClick={(e) => { e.preventDefault(); scrollToSection('gallery') }}>ギャラリー</a>
          <a href="#access" onClick={(e) => { e.preventDefault(); scrollToSection('access') }}>アクセス</a>
          <a href="#reserve" className="btn-primary" onClick={(e) => { e.preventDefault(); scrollToSection('reserve') }}>予約</a>
        </nav>
        <button className="mobile-menu-toggle" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>
      <div className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>お店紹介</a>
        <a href="#menu" onClick={(e) => { e.preventDefault(); scrollToSection('menu') }}>メニュー</a>
        <a href="#gallery" onClick={(e) => { e.preventDefault(); scrollToSection('gallery') }}>ギャラリー</a>
        <a href="#access" onClick={(e) => { e.preventDefault(); scrollToSection('access') }}>アクセス</a>
        <a href="#reserve" onClick={(e) => { e.preventDefault(); scrollToSection('reserve') }}>予約</a>
      </div>
    </header>
  )
}

export default Header
