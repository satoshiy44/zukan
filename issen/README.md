# 神速反射で世界を救え！

写真のようなアメリカの場面で、ゴングのあと「バシッ！」とどこか1か所が変わる。変わったところをすばやくタップするニコ生ランキングゲーム(全5本)。

- 場面は6つ(`SCENE_NAME`)。それぞれ背景 `sNN_bg` と、変化10か所 `e01`〜`e10`、成功 `good`(親指)、失敗 `bad`(目玉が飛び出す)の切り抜き。
  切り抜きの位置は `src/scenes.ts`(`tools/build-images.py` が背景との差分から作る)。3本ぶんではなく選んだ5場面の画像だけ読みこむ
- 1本の流れ: 「一本目」(暗い画面) → 場面が出てゴング → 2〜4.5秒後に「バシッ！」と変化 → 見つけるか3秒で時間切れ → 結果表示
- 減点は変化が出た瞬間から。最初の1秒で200,000点(`FAST_LOSS`)、そのあとは1秒25,000点(`SLOW_PER_SEC`)、時間切れは250,000点(`MAX_LOSS`)
- 当たりは変化した範囲+`HIT_PAD`。ちがう場所のタップは反応しない
- タイムはブラウザの pointerdown の timeStamp で測る(エンジン経由だと0.1〜0.2秒遅れる)。タッチの遅れとして `TAP_LAG_MS`(0.05秒)引く
- 判定: 0.3秒以内 MAGNIFICENT / 0.4秒 EXCELLENT / 0.5秒 GREAT / 1秒 GOOD / それより遅い OK。回避した内容は `src/pinch.ts`
- 正解・時間切れのとき、変わった場所を赤丸でかこんで少しズーム

## 作り直し
- 画像: `python3 tools/build-images.py`(Muse で作った画像から切り抜きと `src/scenes.ts` を作る)。プロンプトは `画像プロンプト_Muse.md`
- 音: `python3 tools/gen-audio.py`。素材を足したら `npx akashic scan asset` のあと、game.json の bgm に `"systemId": "music"` と `"loop": true`
- アイコン: `python3 tools/gen-icon.py /tmp/icon_base.png` のあと `node tools/gen-icon.js /tmp/icon_base.png tools/fonts/ReggaeOne-Regular.ttf`、最後に `python3 tools/shrink-icon.py`(投稿用 icon.jpg。100KB未満・320x320 を確かめる)
- 紹介画像: `python3 tools/gen-promo.py tools/fonts/ReggaeOne-Regular.ttf`(ゲーム画面は tools/promo-shot/)
- 書体 Reggae One は SIL Open Font License(tools/fonts/OFL.txt)
- 投稿用 zip: `npx akashic export zip -o ../dist/shinsoku-hansha.zip --nicolive -f`
