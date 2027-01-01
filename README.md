# 一般社団法人とちぎ地域おこし協力隊ネットワーク 公式サイト

栃木県内の地域おこし協力隊員・OB/OG・関係者をつなぐネットワークの公式サイトです。

- 公開URL(暫定): **https://tochigi-kyoryokutai.pages.dev** — 2026-09-21 時点で**公開中・誰でも閲覧できる**
- 公開URL(本番): **https://tochigi-kyoryokutai.or.jp** — 2026-10-02、Pagesアクティブ・各ページ表示を管理者確認
- 構成: 静的HTML/CSS + Cloudflare Pages(GitHub リポジトリを接続し、main への push ごとに自動デプロイ)
- 活動情報: note の記事を GitHub Actions で定期取得して表示しています

## サイト構成

| ファイル | 役割 |
| --- | --- |
| `index.html` | トップ(団体の紹介・対象別の入口・ネットワークの活動・活動レポート・新着note) |
| `about.html` | 団体概要(法人概要・目的及び事業) |
| `kyoryokutai.html` | 地域おこし協力隊の制度・地域要件・活動や暮らし・任期後の進路 |
| `applicants.html` | 募集一覧と応募前のガイドへの入口 |
| `jobs.html` | 募集情報の掲載準備の案内と栃木県の募集サイトへのリンク |
| `self-check.html`・`choice.html` | 応募前に考えたいこと・地域の選び方 |
| `flow.html`・`faq.html` | 応募から着任までの流れ・よくある質問 |
| `questions.html`・`questions.pdf` | 面談で聞きたい20の質問と印刷用の質問集 |
| `support.html` | 市町向けの募集・受け入れ支援 |
| `_redirects` | 旧 `/careers` などから栃木県の活動PR集への転送 |
| `members.html` | 現役隊員向けの相談例と相談窓口 |
| `municipalities.html` | 市町職員が相談できること・相談窓口 |
| `training.html` | 隊員・市町職員それぞれの研修例 |
| `business.html` | ネットワークができること・県委託事業・活動レポート |
| `works.html` | 年度別の活動実績。法人設立前の活動は分けて記載 |
| `contact.html` | 相談窓口(県内の現役隊員用・市町職員用のGoogleフォーム2件へのリンク) |
| `404.html` | エラーページ(CSSインライン+ルート相対リンク) |
| `css/styles.css` | 基本スタイルとデザイントークン |
| `css/site.css`・`css/top.css` | 共通のヘッダー・フッターと下層ページの調整、トップの配置 |
| その他の `css/` と `js/flow.js` | 各ガイドと募集支援用のスタイル、着任までの流れの目次 |
| `fonts/` | Zen Kaku Gothic New の Regular・Medium と配布ライセンス（SIL OFL 1.1） |
| `js/top.js` | 全ページ共通のメニューの開閉（404を除く） |
| `js/article-filters.js` | 記事の種類と募集の受付状況による絞り込み、記事から一覧へ戻るリンク |
| `js/reading.js` | 記事の目次の開閉と現在位置の表示 |
| `js/analytics.js` | 正式ホストでのみGoogle Analyticsを読み込む共通スクリプト |
| `articles.html` | 記事・お知らせ一覧 |
| `report-2026-12-skillup.html` | 協力隊スキルアップ研修の活動レポート |
| `report-2026-11-municipal-exchange.html` | 市町職員研修・交流会の活動レポート |
| `report-2026-07-exit-strategy.html` | 分野別出口戦略研修の活動レポート |
| `report-2026-05-new-members.html` | 協力隊初任者研修の活動レポート |
| `report-2026-05-municipal-staff.html` | 市町職員基礎研修の活動レポート |
| `images/` | 公開用に縮小し付加情報を除去した記事写真と装飾用のSVG |
| `js/note-policy.js` | note表示の掲載判定。確認済みの仮記事を記事IDで除外 |
| `js/news.js` | `data/notes.json` を読み込んで新着noteを描画 |
| `data/notes.json` | GitHub Actions が自動生成する唯一の可変データ |
| `scripts/fetch-note-rss.mjs` | note RSS → notes.json 変換(依存ゼロ・Node標準のみ) |
| `.github/workflows/fetch-note.yml` | 日次実行(JST 6:30)+手動実行 |

方針: フレームワーク・ビルドステップ・npm 依存を使わない。10年後に誰でも読めることを優先する。

## Cloudflare Pages の設定

Pages の設定値: Production branch `main`、Framework preset `None`、Build command `exit 0`（変換処理なし）、Build output directory `/`（このリポジトリのルート）。[Cloudflare公式の静的HTML手順](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)を参照。

## 保守手順

### 共通ヘッダー/フッターの変更(重要)

ヘッダー・フッターは `404.html` 以外の全HTMLに複製されている。PC用とスマホ用のメニュー、フッターを合わせて更新する。変更するときは**記事を含めた全ページを同時に更新**する。対象は `<!-- ▼共通ヘッダー -->` 〜 `<!-- ▲共通ヘッダー -->`(フッターも同様)のコメントマーカー間。ページ間で異なってよいのはナビの `aria-current` の位置だけ(案内ページと記事一覧は `"page"`、個別記事は「記事・お知らせ」に `"true"`)。

ズレの機械的チェック(リポジトリ直下で実行。`index.html` と `404.html` 以外の全HTMLが対象なので、記事を足してもコマンドを直す必要はない。何も表示されなければOK):

```sh
for f in $(ls *.html | grep -v -e '^index.html$' -e '^404.html$'); do
  diff <(sed -n '/▼共通ヘッダー/,/▲共通ヘッダー/p' index.html | sed -E 's/ aria-current="(page|true)"//') \
       <(sed -n '/▼共通ヘッダー/,/▲共通ヘッダー/p' "$f" | sed -E 's/ aria-current="(page|true)"//') >/dev/null || echo "header: $f"
  diff <(sed -n '/▼共通フッター/,/▲共通フッター/p' index.html) \
       <(sed -n '/▼共通フッター/,/▲共通フッター/p' "$f") >/dev/null || echo "footer: $f"
done
```

### アクセス解析

`404.html` 以外の全ページは `js/analytics.js` を読み込む。測定IDは `G-K4M6ZRL4F3`。
正式ホスト `tochigi-kyoryokutai.or.jp` だけで計測し、localhost・PagesプレビューではGoogleタグを読み込まない。
広告向けシグナルと広告パーソナライズは無効にしている。
利用目的・Cookie・Googleへの送信については `contact.html#privacy` にまとめ、共通フッターからリンクする。
外部フォームへのクリックと、フォーム送信・相談完了は別であり、フォームの入力内容をGAへ送る設定は行わない。

### note アカウントの設定

`scripts/fetch-note-rss.mjs` 冒頭の `const NOTE_ACCOUNT = "tochioko_nw";` は設定済み。アカウントを変更する場合は、この値と `js/note-policy.js` の掲載判定にあるアカウント名を合わせて書き換える(`note-policy.js` はRSS生成と画面表示の両方で使う)。GitHub接続後、Actions タブから「Fetch note RSS」を手動実行(Run workflow)し、取得成功と、データに差分がある場合の bot コミット → サイト反映まで一度通して確認する。

回帰確認は `node --test scripts/news.test.mjs`。生成器のテストは一時ディレクトリで行い、実際の `data/notes.json` は変更しない。実RSSの手動取得は `node scripts/fetch-note-rss.mjs` を使う。

### Actions が赤い・止まったときの一次切り分け

1. `https://note.com/<アカウント名>/rss` をブラウザで開く。404 ならアカウント名の変更を疑う → スクリプトの `NOTE_ACCOUNT` を修正
2. 一時的な取得失敗なら翌日の実行で自然回復する(失敗時は前回の正常データが残る設計。サイト表示は壊れない)
3. schedule 実行はリポジトリに60日間活動がないと GitHub が自動停止する。workflow 内の keepalive ステップで防いでいるが、止まっていたら Actions タブ → 対象 workflow → 「Enable workflow」で再有効化
4. 失敗通知メールは workflow ファイルの最終更新者に届く。見落とさないこと

### ローカルでの確認方法

本番はドメイン直下(ルート)配信。リポジトリ直下でサーバを起動して確認する:

```sh
python3 -m http.server 8000
# → http://localhost:8000/ を開く
```

転送規則や拡張子なしのURLは、Wrangler を使える環境で `wrangler pages dev . --ip 127.0.0.1` を実行して確認できる。ブランチを push すると外部から閲覧できるプレビュー URL が発行される。

確認する幅: 320px / 375px / PC。JS無効でも新着セクションが消えるだけで他が無傷なこと。

### ドメイン関連(年次・重要)

- **ドメイン `tochigi-kyoryokutai.or.jp` の更新を切らさない**(さくらインターネット管理)。更新期限・更新方法・支払い方法・通知メールの受信可否を年1回確認する。サイトが死ぬ最有力シナリオは技術障害ではなくドメイン失効
- GitHub Organization のオーナー、Cloudflare アカウントの管理者は、それぞれ2名以上を維持する(担当者が動けなくなっても運営が続くように)
- ホスティング(Pages)・DNSはCloudflare、ドメイン取得・更新管理はさくらインターネット。メール方式は未決定。両サービスのログイン情報と2段階認証の復旧コードは法人で保管する

### その他の未了タスク

- (任意)一般向けお問い合わせフォーム → 現状は相談窓口2フォーム(現役隊員向け・市町職員向け)へのリンクで運用中
- 法人英語表記の確定 → 共通フッター+`about.html` の JSON-LD に追記

### 既知の割り切り

- favicon は SVG のみ(画像ファイルを持たない方針)。Safari ではデフォルトアイコンになることがあるが許容する
- 見出しと本文は Zen Kaku Gothic New を使い、読み込み中や取得できない場合は端末のゴシック体で表示する。

## 記事の追加（2026-10-30）

公式サイトの記事は静的HTMLで掲載する。記事一覧は `articles.html`。レポート以外のお知らせも同じ一覧へ載せ、記事の種類は各項目の短いラベルで示す。記事が少ない間は検索や分類別ページを設けない。

1. 既存の記事HTMLを基に本文・タイトル・説明・canonical・OG情報・公開日を設定する。公開日とイベント開催日を混同しない。
2. 写真は公開可否を確認してから、縮小しEXIF等を除去したものだけを `images/` に置く。内部確認メモ・名簿・原本資料は置かない。キャプションは補足が必要な場合だけ付ける。
3. `articles.html` に記事を追加する。活動レポートの場合はホームの「活動レポート」と `business.html` からもたどれるようにする。
4. `works.html` の該当年度に活動を加える。研修には開催日、対象、研修名、扱った内容を簡潔に記し、活動レポートがあればリンクを付ける。
5. 共通部の一致、内部リンク、320px・375px・PC表示、写真の読み込みを確認する。

### 一覧の分類と募集の受付状況

`articles.html` の `li.article-list-item` に種類を指定し、読者が見る `.article-category` にも同じ意味のラベルを書く。掲載順はHTMLの順。活動レポートだけの間は分類を表示せず、別の種類が加わると掲載のある分類だけを表示する。新しい記事の本文でも `js/article-filters.js` と `.article-back` を引き継ぐ。

| 表示 | data-kind | data-state |
| --- | --- | --- |
| 活動レポート | reports | 指定なし |
| 応募前のガイド | features | 指定なし |
| お知らせ | news | 指定なし |
| 募集中 | jobs | open |
| 募集終了 | jobs | closed |

募集情報の入口は `jobs.html`。記事一覧にも募集を載せる場合、「募集」を開くと募集中のものを表示する。終了した募集があるときは「募集終了」も選べる。募集中が0件なら県の一覧へ案内する。「すべて」では終了分にも受付状況を明記する。締切や早期終了は募集元に確認し、終了時は一覧の `data-state` と表示ラベルを更新する。詳細にも終了を明記し、応募ボタンを外す。日付からの自動判定は行わない。

記事を追加したら分類ごとの件数と記事から一覧へ戻る操作を確認する。JavaScriptを無効にしても全件と受付状況が読めることを確かめる。

### 記事の目次

記事の目次は `report-2026-12-skillup.html` の構造を参照する。各記事の見出しに合わせた項目名にし、リンク（例 `href="#section-1"`）を本文の見出し（例 `<h2 id="section-1" tabindex="-1">`）と対応させる。見出し数は記事によって異なる。スマートフォン幅で目次の開閉、移動後に見出しが隠れないこと、広い画面で現在位置が分かることを確認する。

記事一覧と本文はJS無効でも読める。noteのRSS反映は従来の別枠で維持する。表示側は `js/note-policy.js` を通し、確認済みの仮記事 `n473cce466438` をタイトル変更後も除外する。サイトの本文がnoteへ自動投稿される仕組みはない。

共有CSS・表示スクリプトを変更したときは、HTMLの参照URLの更新番号（例：`css/styles.css?v=20261030-articles`）も全ページで揃えて更新する。既存の閲覧者に古いファイルが残った状態でも新しいレイアウトが読み込まれることを、本番で確認する。
