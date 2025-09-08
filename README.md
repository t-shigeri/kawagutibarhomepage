# 川口バル ホームページ (React + Vite)

平尾の小さなバル「川口バル」の公式ホームページです。React + Viteで構築されています。

## 技術スタック

- **フレームワーク**: React 18
- **ビルドツール**: Vite
- **スタイリング**: CSS Modules / CSS Variables
- **デザイン**: ダークテーマ（ワインレッド・ブラスアクセント）
- **レスポンシブ**: モバイル対応

## セクション構成

1. **Hero** - メインビジュアルとキャッチコピー
2. **About** - お店紹介
3. **Menu** - フード・ドリンクメニュー
4. **Gallery** - 料理・店内写真
5. **Access** - アクセス情報・営業時間
6. **Reserve** - 予約・お問い合わせ
7. **Footer** - フッター情報

## プロジェクト構成

```
kawaguchi-bar/
├─ public/                 # 静的ファイル
│  ├─ hero.svg            # ヒーロー画像
│  ├─ dishes/             # 料理写真
│  └─ interior/           # 店内写真
├─ src/
│  ├─ components/          # Reactコンポーネント
│  │  ├─ Header.jsx       # ヘッダー
│  │  ├─ Hero.jsx         # ヒーローセクション
│  │  ├─ About.jsx        # お店紹介
│  │  ├─ Menu.jsx         # メニュー
│  │  ├─ Gallery.jsx      # ギャラリー
│  │  ├─ Access.jsx       # アクセス
│  │  ├─ Reserve.jsx      # 予約
│  │  └─ Footer.jsx       # フッター
│  ├─ App.jsx             # メインアプリケーション
│  ├─ main.jsx            # エントリーポイント
│  └─ index.css           # グローバルスタイル
├─ index.html             # HTMLテンプレート
├─ package.json           # 依存関係
├─ vite.config.js         # Vite設定
└─ README.md              # このファイル
```

## セットアップ

### 前提条件
- Node.js 18以上
- npm または yarn

### インストール

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev

# 本番ビルド
npm run build

# プレビュー
npm run preview
```

## カスタマイズ項目

以下の項目は実際の店舗情報に合わせて修正してください：

### 必須修正項目
- [ ] 正式店名の英字表記
- [ ] 正式住所・電話番号
- [ ] 営業時間・定休日
- [ ] 予約チャネル（電話/Instagram/LINE）
- [ ] メニューと価格
- [ ] 実際の写真（外観/内観/料理）
- [ ] SNSリンク

### 画像の差し替え
現在はプレースホルダー画像（SVG）を使用しています。実際の写真に差し替える際は：

1. `public/hero.svg` → 実際のヒーロー画像
2. `public/dishes/*.svg` → 料理写真
3. `public/interior/*.svg` → 店内写真

### メニューの更新
`src/components/Menu.jsx`の`menuData`オブジェクトを編集してメニューを更新できます。

## デプロイ方法

### Vercel
1. GitHubにリポジトリを作成
2. VercelでNew Project
3. GitHubリポジトリを接続
4. 自動デプロイ

### Netlify
1. GitHubにリポジトリを作成
2. NetlifyでNew site from Git
3. GitHubリポジトリを接続
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

### Cloudflare Pages
1. GitHubにリポジトリを作成
2. Cloudflare PagesでNew Project
3. Gitを接続
4. Build settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`

## 今後の拡張予定

- [ ] TypeScript化
- [ ] 簡易予約フォーム（API連携）
- [ ] メニュー管理（CMS連携）
- [ ] 期間限定メニュー表示
- [ ] 多言語対応（i18n）
- [ ] SEO強化（React Helmet）
- [ ] PWA対応

## 開発コマンド

```bash
# 開発サーバー起動
npm run dev

# 本番ビルド
npm run build

# プレビュー
npm run preview

# リンター実行
npm run lint
```

## ライセンス

© 2024 川口バル
