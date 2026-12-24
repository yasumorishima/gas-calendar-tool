# CLAUDE.md

Google Apps Script のWebアプリ（カレンダー一括登録ツール）。ユーザーへの応答は日本語で。

## 構成
- `Code.gs` … サーバー側（テンプレート保存は UserProperties の `savedEventNames`、カレンダー登録は `addEventsToCalendarDirectly`）
- `Index.html` … 画面。①予定の内容 → ②日付を選ぶ → ③カレンダーに登録 の3ステップ構成
  - 「よく使う予定」= テンプレート。保存してもカレンダーには登録されない（この区別を画面上で崩さないこと）
  - スマホ（≤1024px）は `!important` 付きの大きいサイズ指定があるので、新しい要素を足したらモバイル用の指定も追加する

## デプロイ（自動）
- `main` に `Code.gs` / `Index.html` / `appsscript.json` の変更が入ると `.github/workflows/deploy-gas.yml` が
  `clasp push -f` → `clasp update-deployment` を実行し、既存URLのまま新バージョンになる
- Webアプリ URL: https://script.google.com/macros/s/AKfycbxMSGHa3--q4Q6Iw6aJNSfbJ0XvJmUpOt_8wfYduVGP69NLd6Mh-Fo7SkemPobMQSo/exec
- スクリプトID: `.clasp.json`（GAS上のプロジェクト名は「GASスケジュール作成…」）/ デプロイID: ワークフロー内 `DEPLOYMENT_ID`
- 認証: リポジトリ Secret `CLASPRC_JSON`（`~/.clasprc.json` の内容。refresh_token があれば足りる）
- 「新しいデプロイ」は作らない（URLが変わる）。必ず既存デプロイを更新する
- ユーザーは「修正したらマージしてURLまで反映」まで期待している。修正 → PR → マージ → Actions 成功確認 までやる

## 認証が切れたとき（クラウドから再ログイン）
1. `npm i -g @google/clasp` → `clasp login --no-localhost` をバックグラウンドで起動し、表示された認可URLをコードブロックで渡す
2. ユーザーが許可すると localhost のエラー画面になる。そのURLを「︙→共有→リンクをコピー」(Android) /「共有→コピー」(iPhone) で貼ってもらう
3. 生成された `~/.clasprc.json` の内容を Secret `CLASPRC_JSON` に登録してもらう（Secret はこちらから設定できない）

## 動作確認
- `google.script.run` をモックした HTML（`docs/screenshots/make_mock.py` で生成できる）を Playwright（`/opt/pw-browsers` の Chromium）で開き、スマホ幅（430px）でスクリーンショット確認する

## README の画像・GIF
- `docs/images/` の画像と `demo.gif` は `./docs/screenshots/make.sh` で作り直せる（モック → Playwright → ffmpeg）
- 冒頭の `overview3d.gif` は説明用の3Dイメージ。`docs/screenshots/scene3d.html`（three.js）を直して `./docs/screenshots/make3d.sh` で作り直す。3ステップの流れや言葉を変えたらこちらも合わせる
- 画面（`Index.html`）の見た目を変えたら作り直して README と一緒にコミットする
- README は非エンジニア向け（日本語・画像中心）。技術的な話は「開発者向け情報」の折りたたみ内に書く

## 一時ファイルの置き方（2026-12-20）

- 一時ファイル（確認用スクリプト・画面写真・ログ・PR の本文の下書き）はリポジトリに置かず、セッションの一時フォルダ（クラウドは scratchpad、ローカルは決めた作業用フォルダ）に置く。
- 一時フォルダの直下にはファイルを置かない。`tasks/<作業名>/` を作り、その中だけに置く。何度も使う道具は `bin/`、終わった作業は `archive/` に移す。
- 一時フォルダの `README.md` にこの決まりを書いておき、作業の前に読む。

## 確認の量とレビュー（2026-12-23）

- このリポジトリに別の決まりがあるときは、そちらを優先する。
- 変えた所のテストを 1 回、最後に全体を 1 回。通ったテストの走らせ直しや、頼まれていない新旧の速度比較はしない。再現しにくいバグ、DB の移行、本番・認証が絡む変更、研究の測定は、必要なだけ確かめる。
- レビュー（サブエージェント・ほかのセッション・CodeRabbit）の意見は、実コード・実データで確かめてから採るか決める。反対されただけで止まらない。
- 人に見せる図・ページ・動画は、作っていないサブエージェントに厳しく見てもらって直す（最大 2 回）。渡すときに、弱い所と確かめられなかった所を書く。

## 頼み方と確かめ方（2026-12-24）

- このリポジトリに別の決まりがあるときは、そちらを優先する。凍結した研究のコードや事前登録の手順は変えない。
- サブエージェントや定期実行に頼むときは、結果・範囲・根拠にするデータ・終わりの条件を書く。細かい手順は、外すと壊れるものだけ書く。
- 画面やアプリを変えたら、テストだけで済ませず、実際に動かして結果を見る。起動や確認に手間がかかるなら、動かして確かめた手順・操作の流れ・合格の条件・証拠の出し方を `.claude/skills/verify/SKILL.md` に残す（鍵や個人情報は書かない）。
- 速さや大きさを直すときは、先に数値の目標を決め、測って直すのを繰り返す。
- 判断を誤ったら、何を知っていれば正しくできたかを考え、このリポジトリの文書に足す。
