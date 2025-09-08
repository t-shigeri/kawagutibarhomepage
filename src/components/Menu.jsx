import * as React from 'react'

const Menu = () => {
  const menuData = {
    foods: [
      { name: '前菜盛り合わせ', price: 980, desc: '季節の前菜3種' },
      { name: '季節のアヒージョ', price: 880, desc: 'バゲット付' },
      { name: '自家製パテ・ド・カンパーニュ', price: 780, desc: '粒マスタード' },
      { name: '牛ハラミのグリル', price: 1480, desc: '赤ワインソース' },
    ],
    drinks: [
      { name: 'ハウスワイン（赤/白）', price: 600, desc: 'グラス' },
      { name: 'クラフトビール', price: 780, desc: '日替わり' },
      { name: '自家製サングリア', price: 680, desc: '季節の果実' },
      { name: 'ノンアルカクテル', price: 600, desc: 'お任せ' },
    ]
  }

  const MenuCard = ({ title, items }) => (
    <div className="menu-card">
      <h3>{title}</h3>
      <ul>
        {items.map((item, index) => (
          <li key={index} style={{ margin: '8px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
              <strong>{item.name}</strong>
              <span className="price">¥{item.price.toLocaleString()}</span>
            </div>
            <div style={{ color: '#a7a7a7', fontSize: '14px' }}>
              {item.desc || ''}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <section id="menu" className="section alt">
      <div className="container">
        <h2>メニュー</h2>
        <div className="menu-grid">
          <MenuCard title="フード" items={menuData.foods} />
          <MenuCard title="ドリンク" items={menuData.drinks} />
        </div>
        <p className="note">※ 仕入れ状況により価格・内容が変更になる場合があります。</p>
      </div>
    </section>
  )
}

export default Menu
