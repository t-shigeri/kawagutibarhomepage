import * as React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <small>© {currentYear} 川口バル</small>
        <small className="policy">特定商取引法に基づく表記 / プライバシーポリシー</small>
      </div>
    </footer>
  )
}

export default Footer
