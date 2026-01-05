# JRE Discount Calculator for Yahoo! Transit

![Version](https://img.shields.io/badge/version-0.1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

Yahoo!乗換案内の検索結果画面において、JR東日本の株主優待割引（4割引）適用後の運賃を表示するChrome拡張機能です。

## 📖 概要 (Overview)

Yahoo!乗換案内でルート検索をすると、JR東日本の管轄路線が含まれる場合に自動でDOMを解析し、正規運賃の横に「株主優待割引適用後の運賃」を表示します。

## 🚀 インストール方法 (Installation)

以下の手順で「パッケージ化されていない拡張機能」として読み込んでください。

1. このリポジトリをCloneまたはダウンロードします。
   ```bash
   git clone https://github.com/GenbuHase/yahoo-transit-jre-calculator.git
   ```

2. 依存関係をインストールし、ビルドします。
   ```bash
   npm install
   npm run build
   ```

3. Chromeブラウザを開き、アドレスバーに `chrome://extensions/` と入力します。
4. 右上の **「デベロッパーモード」** をONにします。
5. **「パッケージ化されていない拡張機能を読み込む」** をクリックし、生成された `dist` フォルダを選択します。

## 🛠 使い方 (Usage)

1. [Yahoo!乗換案内](https://transit.yahoo.co.jp/) にアクセスします。
2. 通常通り経路を検索します（例: 「大宮」→「仙台」）。
3. 検索結果リストの運賃の横に、緑色で優待割引後の運賃が表示されます。

## ⚙️ 技術スタック (Tech Stack)

- **Manifest V3**
- Vue3
- TypeScript / Vite
- @crxjs/vite-plugin

## ⚠️ 免責事項 (Disclaimer)

- 本拡張機能は個人の趣味で作成されたものであり、**ヤフー株式会社および東日本旅客鉄道株式会社（JR東日本）とは一切関係ありません。**
- 表示される運賃は概算です。実際の窓口での購入価格と異なる場合があります。
- サイトの仕様変更により、予告なく動作しなくなる可能性があります。