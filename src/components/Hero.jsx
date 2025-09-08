import * as React from 'react'

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="hero">
      <div className="overlay"></div>
      <div className="container hero-inner">
        <h1>平尾で、1日の終わりに寄りたい小さなバル。</h1>
        <p>ワインと季節の小皿。気軽に、ちょっと良い夜を。</p>
        <div className="cta-row">
          <button className="btn-primary" onClick={() => scrollToSection('reserve')}>
            予約する
          </button>
          <button className="btn-ghost" onClick={() => scrollToSection('menu')}>
            メニューを見る
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
