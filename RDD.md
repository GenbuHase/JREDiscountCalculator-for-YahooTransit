# Yahoo! Transit JRE Discount Calculator - 要件定義書

## 1. 概要 (Overview)

「Yahoo!乗換案内」の検索結果ページにおいて、JR路線（JRおよび新幹線）が検出された場合に、**株主優待割引（4割引）** 適用後の運賃を自動計算して表示するChrome拡張機能（Manifest V3）を作成してください。

## 2. 技術スタック (Technical Stack)

- **Runtime:** Chrome Extension Manifest V3
- **Build Tool:** Vite + @crxjs/vite-plugin
- **Language:** TypeScript
- **Package Manager:** npm
- **Framework:** Vue 3

## 3. ディレクトリ構成 (Directory Structure)

以下の構成に従ってください：
yahoo-transit-jre-calculator/
├── src/
│   ├── ***                 # ソース群
│   └── manifest.json       # Manifest V3
├── package.json
├── vite.config.ts
├── tsconfig.json
├── LICENSE
├── RDD.md
└── README.md

## 4. 機能要件 (Functional Requirements)

### 4.1. ドメインロジック (`src/logic/`)

#### A. `lineChecker.ts`

- **目的:** 指定された路線名がJR（または新幹線）であるかを判定する。
- **実装:**
  - 関数 `isJRLine(lineName: string): boolean` をエクスポートする。
  - **判定ロジック:**
    - `lineName` に文字列 "JR" または "新幹線" が含まれている場合は `true` を返す。
    - それ以外は `false` を返す。
    - ※ホワイトリストは使用せず、単純な文字列マッチングで実装すること。

#### B. `fareCalculator.ts`

- **目的:** 割引運賃を計算する。
- **ルール:** 運賃の4割引（40% OFF）。
- **端数処理:**
  - 計算式: `Math.floor(originalPrice * 0.6 / 10) * 10`
  - (JRの運賃計算規則に基づき、10円未満を切り捨てる)。
- **エクスポート:** `calculateDiscountFare(price: number): number`

### 4.2. コンテンツスクリプト (`src/content/index.ts`)

#### A. 対象URL
- `https://transit.yahoo.co.jp/search/result*`

#### B. DOM操作の手順

1. **ルート要素の特定:**
   - 検索結果の各ルートコンテナを取得する（ターゲットサイトのHTML構造に基づき、`.route-element` 等の適切なクラス名を特定して実装すること）。
2. **データ抽出:**
   - 各ルートから **路線名** のテキストを抽出する。
   - **運賃** のテキストを抽出し、数値にパースする（例: "5,000円" → `5000`）。
3. **条件チェック:**
   - `lineChecker.isJRLine()` を使用して、そのルートが計算対象か判定する。
4. **DOM挿入:**
   - 対象の場合、`fareCalculator.calculateDiscountFare()` で新価格を計算する。
   - 新しいDOM要素を作成する。ComponentはVueで実装すること。
   - 元の運賃要素の隣にこの要素を追加する。
   - 緑色のスタイル（文字色: #009900, 太字）を適用する。

## 5. 実装上の制約 (Implementation Constraints)

- **DOMの安全性:** Yahoo!乗換案内の既存レイアウトを崩さないようにすること。
- **冪等性 (Idempotency):** スクリプトが複数回実行されたり、動的に更新されたりする場合がある。同じ要素に割引タグを二重に追加しないようにすること（追加前に `.jre-discount-tag` クラスの存在チェックを行う）。
- **エラーハンドリング:** 価格のパースに失敗した場合は何もしない（コンソールログを出して処理を中断するのみ）。

## 6. 成果物 (Deliverables)
- 必要な設定ファイル（`package.json`, `vite.config.ts`, `manifest.json`）をすべて生成すること。
- `src/` 配下のソースコードを生成すること。