# 📅 カレンダー一括登録ツール

**同じ予定を、何日分でもまとめて Google カレンダーに登録できる** スマホ向けの Web アプリです。
シフト（早番・遅番）、通院、定例の予定などを、1日ずつ入力する手間なく登録できます。

<p align="center">
  <img src="docs/images/overview3d.gif" width="640" alt="予定を1つ決めて、日付を選び、「カレンダーに登録する」を押すと、選んだ5日分のカレンダーに予定がまとめて入る様子の3Dアニメーション">
</p>
<p align="center"><sub>▲ しくみのイメージ（実際の画面は下の「使い方」にあります）</sub></p>

---

## 🌟 できること

| | |
|---|---|
| 📆 **まとめて登録** | カレンダーで日付をポンポンとタップするだけ。5日分でも20日分でも1回で登録できます |
| ⭐ **よく使う予定** | 「早番 7:00〜16:00」のような予定を保存しておけば、次からはワンタップで入力完了 |
| 👀 **登録前に確認** | 「『早番』を 12月3日・4日… の 5日分 登録します」と、何が登録されるかを文章で表示 |
| 🎨 **色分け** | Google カレンダーの色（青・オレンジ・緑など）を予定ごとに指定できます |
| 🔁 **二重登録しない** | 同じ日に同じ名前の予定がすでにあれば、自動でスキップします |
| 📱 **スマホで見やすい** | 大きな文字・大きなボタン。年配の方でも押し間違えにくいデザインです |

---

## 📖 使い方（3ステップ）

画面は上から **① → ② → ③** の順に並んでいます。上から順に進めるだけです。

<p align="center">
  <img src="docs/images/demo.gif" width="320" alt="使い方の流れ（よく使う予定をタップ → 日付をタップ → 登録）">
</p>
<p align="center"><sub>▲ 実際の操作の流れ（約20秒）。赤い丸がタップした場所です</sub></p>

<table>
<tr>
<th width="33%">① 予定の内容を決める</th>
<th width="33%">② 日付を選ぶ</th>
<th width="33%">③ カレンダーに登録</th>
</tr>
<tr valign="top">
<td><img src="docs/images/step1.png" alt="① 予定の内容"></td>
<td><img src="docs/images/step2.png" alt="② 日付を選ぶ"></td>
<td><img src="docs/images/step3.png" alt="③ カレンダーに登録"></td>
</tr>
<tr valign="top">
<td>

**「よく使う予定」をタップ**すると、名前・時間・色が自動で入ります。<br>
初めての予定は、名前・時間・色を手で入力します。

</td>
<td>

**登録したい日をタップ**します（もう一度タップで解除）。<br>
何日でも選べます。月は上の欄で切り替えます。

</td>
<td>

**確認文を読んで**、合っていれば<br>
**「📅 カレンダーに登録する」** を押します。<br>
画面の下に「◯件追加しました」と出たら完了です。

</td>
</tr>
</table>

---

## ⭐ 「よく使う予定」と「カレンダーに登録」の違い

ここが一番まぎらわしいところです。**2つはまったく別のボタン**です。

```mermaid
flowchart LR
    A["⭐ この内容を<br>「よく使う予定」に保存"] -->|保存されるだけ| B[("よく使う予定<br>（このアプリ内のメモ）")]
    B -->|次回からタップで呼び出し| C["① 予定の内容"]
    C --> D["② 日付を選ぶ"] --> E["📅 カレンダーに登録する"]
    E -->|ここで初めて| F[("Google カレンダー")]

    style A fill:#e8f8ee,stroke:#20bf6b
    style B fill:#e8f8ee,stroke:#20bf6b
    style E fill:#ece9fb,stroke:#667eea
    style F fill:#ece9fb,stroke:#667eea
```

| ボタン | 何が起きる？ | Google カレンダーに予定は入る？ |
|---|---|---|
| ⭐ この内容を「よく使う予定」に保存 | 入力内容を**テンプレートとして保存**。次回からワンタップで呼び出せる | ❌ 入らない |
| 📅 カレンダーに登録する | 選んだ日付に**実際に予定を登録** | ✅ 入る |

<p align="center">
  <img src="docs/images/save.png" width="320" alt="よく使う予定に保存ボタン（保存だけではカレンダーに登録されません）">
</p>

> 💡 同じ名前で保存すると、前の内容が上書きされます（時間を変えたいときに便利）。

### よく使う予定を消したいとき

画面のいちばん下の **「⚙️ よく使う予定の管理（削除）」** を開き、消したい予定の「削除」を押します。
（カレンダーに登録済みの予定は消えません）

<p align="center">
  <img src="docs/images/manage.png" width="320" alt="よく使う予定の管理">
</p>

---

## ❓ よくある質問

<details>
<summary><b>登録した予定を取り消したい</b></summary>

このアプリからは削除できません。Google カレンダーのアプリで、該当の予定を開いて削除してください。
</details>

<details>
<summary><b>同じ日に2回登録したらどうなる？</b></summary>

同じ日に**同じ名前**の予定がすでにある場合は、自動でスキップされます（二重登録になりません）。
メッセージの「◯件追加しました」の件数が、実際に追加された数です。
</details>

<details>
<summary><b>「登録先カレンダー」は何を入れる？</b></summary>

通常は自分のメールアドレスが自動で入っているので、触らなくて大丈夫です。
家族と共有しているカレンダーなど、別のカレンダーに入れたいときだけ、そのカレンダーのIDに書き換えます。
</details>

<details>
<summary><b>夜勤のように日付をまたぐ予定は？</b></summary>

終了時間が開始時間より前（例: 22:00〜06:00）の場合は、自動で翌日の朝までの予定として登録されます。
</details>

<details>
<summary><b>「入力をすべてクリア」を押したら、よく使う予定も消える？</b></summary>

消えません。クリアされるのは画面の入力欄と選んだ日付だけです。
</details>

---

## 🔧 開発者向け情報

<details>
<summary><b>技術構成・ファイル構成</b></summary>

- **Google Apps Script**（サーバー側・Google カレンダーへの登録）
- **HTML / CSS / JavaScript**（画面。外部ライブラリなし）
- **PropertiesService（UserProperties）**（「よく使う予定」をユーザーごとに保存）

```
gas-calendar-tool/
├── Code.gs                          # サーバー側の処理
├── Index.html                       # 画面（①②③の3ステップ）
├── appsscript.json                  # GAS の設定（タイムゾーン・Webアプリ設定）
├── .clasp.json / .claspignore       # clasp の設定（上の3ファイルだけを送る）
├── .github/workflows/deploy-gas.yml # main に入ったら自動デプロイ
├── docs/images/                     # README 用の画像・GIF
├── docs/screenshots/                # 画像・GIF を作り直すスクリプト
└── CLAUDE.md                        # Claude Code 向けのメモ
```

サーバー側の関数:

```javascript
getCurrentUserEmailAndEventNames()   // ユーザーのメールと「よく使う予定」一覧
addEventNames(newEventDetails)       // よく使う予定を保存（同名は上書き）
deleteEventNameFromList(name)        // よく使う予定を削除
addEventsToCalendarDirectly(calendarId, month, days, title, isAllDay, start, end, color)
```
</details>

<details>
<summary><b>自分の Google アカウントに設置する方法</b></summary>

1. [Google Apps Script](https://script.google.com/) で新しいプロジェクトを作成
2. `Code.gs` の内容をコピーして貼り付け
3. `Index.html` という HTML ファイルを作り、内容をコピーして貼り付け
4. 「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」
   - 次のユーザーとして実行: 自分
   - アクセスできるユーザー: 必要に応じて選択
5. 表示された URL をスマホで開き、ホーム画面に追加すると便利です
</details>

<details>
<summary><b>自動デプロイ（GitHub Actions）</b></summary>

`main` に `Code.gs` / `Index.html` / `appsscript.json` の変更が入ると、
`.github/workflows/deploy-gas.yml` が `clasp push` して既存のデプロイを新バージョンに更新します（**URLは変わりません**）。

- 必要な Secret: `CLASPRC_JSON`（`clasp login` 後の `~/.clasprc.json` の内容）
  — Settings → Secrets and variables → Actions に登録
- スクリプトIDは `.clasp.json`、デプロイIDはワークフローファイル内
- Actions タブの「Run workflow」から手動実行も可能
- ⚠️ GAS エディタで直接編集した内容は、次の自動デプロイで上書きされます。修正は GitHub 側で行ってください
- 認証エラーで失敗したら、`clasp login` し直して Secret を更新してください
</details>

<details>
<summary><b>README の画像・GIF を作り直す</b></summary>

画面（`Index.html`）を変更したら、次のコマンドで `docs/images/` の画像とGIFを作り直せます。
`google.script.run` をダミーに置き換えたページを Playwright（Chromium）でスマホ幅（430px）で操作して撮影しています。

```bash
./docs/screenshots/make.sh   # 必要: python3 / node + playwright / ffmpeg
```

冒頭の3Dアニメーション（`overview3d.gif`）は画面の撮影ではなく、three.js で描いた説明用のイメージです。
場面は `docs/screenshots/scene3d.html` にあり、次のコマンドで作り直せます。

```bash
./docs/screenshots/make3d.sh # 必要: node + playwright / npm / ffmpeg
```
</details>

---

## 👤 作者

**Yasunori Morishima（盛島康徳）**
- GitHub: [@yasumorishima](https://github.com/yasumorishima)
- Kaggle: [@yasunorim](https://www.kaggle.com/yasunorim)
- LinkedIn: [Yasunori Morishima](https://www.linkedin.com/in/yasunori-morishima-b70229241/)

## 📄 ライセンス

MIT License

> 💡 *カレンダー管理を、だれにでもシンプルに。*
