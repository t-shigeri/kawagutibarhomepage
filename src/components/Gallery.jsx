import * as React from 'react'

const Gallery = () => {
  const images = [
    { src: '/dishes/1.svg', alt: '料理1' },
    { src: '/dishes/2.svg', alt: '料理2' },
    { src: '/dishes/3.svg', alt: '料理3' },
    { src: '/interior/1.svg', alt: '店内1' },
    { src: '/interior/2.svg', alt: '店内2' },
    { src: '/interior/3.svg', alt: '店内3' },
  ]

  return (
    <section id="gallery" className="section">
      <div className="container">
        <h2>ギャラリー</h2>
        <div className="gallery-grid">
          {images.map((image, index) => (
            <img key={index} src={image.src} alt={image.alt} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
