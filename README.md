# 🐶 東京ドッグイベントカレンダー 2026

2026年に東京で開催されるドッグイベント情報を、開催日順にまとめた静的サイトです。

- 📅 開催日・会場の一覧(開催日順・月別フィルター付き)
- 🔗 各イベントの引用元リンク(公式サイト / Instagram / X / 紹介ページ)
- 🐾 犬好き向けのかわいいデザイン・スマホ対応
- ⏳ 日程未発表のイベントは「例年からの見込み」と明記

## GitHub Pages での公開方法

1. GitHub のリポジトリページで **Settings → Pages** を開く
2. **Source** を「Deploy from a branch」にする
3. **Branch** で公開したいブランチ(例: `main`)と `/ (root)` を選んで **Save**
4. 数分後に `https://<ユーザー名>.github.io/dog-events-tokyo/` で公開されます

## イベントの追加・更新方法

`events.js` の `EVENTS` 配列にオブジェクトを追加するだけで、自動的に開催日順に表示されます。

```js
{
  name: "イベント名",
  date: "2026-08-01",            // 開催初日 (並び順に使用)
  date_end: "2026-08-02",        // 複数日開催の場合のみ
  date_text: "2026年8月1日(土)・2日(日)",  // 表示用
  location: "会場名(区市名)",
  description: "イベントの説明",
  links: [
    { url: "https://...", type: "official" },   // official / instagram / x / web
    { url: "https://www.instagram.com/...", type: "instagram" }
  ],
  confirmed: true,               // false にすると「日程は見込み」タグを表示
  day_tbd: true,                 // 日付未定のとき (日付バッジが「未定」になる)
  recurring: true                // 定期開催イベントのとき
}
```

## 注意

掲載情報は作成時点の調査に基づくものです。開催日・会場は変更になる場合があるため、
おでかけ前に必ず各イベントの引用元(公式サイト・Instagram・X)をご確認ください。
