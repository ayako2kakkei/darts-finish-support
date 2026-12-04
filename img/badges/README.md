# ストアの公式バッジ

各社の配布元から 2026-12-04 に取得したもの。**画像は改変しない**（色・文字・縦横比を変えない。余白と最小サイズは各ガイドラインに従う）。
ファイル名はサイトの言語コード。ない言語は `en-GB` を使う（`home.js` の `APPLE_BADGES` / `GOOGLE_BADGES`）。

## App Store（apple/*.svg）

- 取得元: `https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/<言語-国>?size=250x83`
  （例: ja-jp, zh-cn, zh-tw, pt-br, no-no, ar-ar。英語版 `en-GB` は en-gb＝en-us と同じ画像）
- Apple が言語版を用意していないコードは英語版が返ってくるので、英語版と同じ画像になった言語は置いていない。
- あり（36）: ar bg ca cs da de el en-GB es et fi fr he hu id it ja ko lt lv ms nb nl pl pt-BR pt-PT ro ru sk sl sv th tr vi zh-Hans zh-Hant
- なし（英語版を表示）: af fil hi hr uk bn ur ta te kn ml mr gu pa or sr is sq mk be hy ka az kk ky mn fa eu gl rm sw am ne si my km lo
- ガイドライン: https://developer.apple.com/app-store/marketing/guidelines/ （高さ 40px 以上、周りに高さの 1/4 以上の余白）

## Google Play（google/*.png）

- 取得元: `https://play.google.com/intl/en_us/badges/static/images/badges/<言語>_badge_web_generic.png`
  （例: zh-cn, zh-tw, pt-br, iw＝ヘブライ語, no＝ノルウェー語, pt＝ポルトガル語（ポルトガル）, ua＝ウクライナ語）
- PNG は 646×250 で、四辺に約 41px の透明な余白がある。表示は style.css の `.badge-google` で、見える高さを App Store のバッジに揃えている。
- あり（71）: af am ar az be bg bn ca cs da de el en-GB es et eu fa fi fil fr gl gu he hi hr hu hy id is it ja ka kk km kn ko ky lo lt lv mk ml mn mr ms my nb ne nl pa pl pt-BR pt-PT ro ru si sk sl sq sr sv sw ta te th tr uk ur vi zh-Hans zh-Hant
- なし（英語版を表示）: or rm
- ガイドライン: https://partnermarketinghub.withgoogle.com/brands/google-play/visual-identity/badge-guidelines/ （他ストアのバッジと同じ大きさ以上、改変しない）

## 加工について（2026-12-04）

ユーザー指示（2026-12-04）で、2つのバッジを同じ大きさ・同じ角丸にそろえるため、**CSS の黒い角丸ボタンの上に画像を置いている**（`style.css` の `.store-badge`、`home.js` の Google 側の位置計算）。画像は伸縮しない。App Store の SVG は灰色の縁（#a6a6a6）を黒（#000）に塗り替えてあり（元は git の履歴 ade8b51）、Google の PNG は縁を枠の外へはみ出させて見せない。各社のガイドラインの「改変しない」からは外れるので、ストアから修正を求められたら元の表示に戻す。
