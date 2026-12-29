import type { Copy } from './ko'

/** 제목의 '/'는 줄이 바뀌어도 되는 자리(文節)를 표시한다. */
export const ja: Copy = {
  htmlLang: 'ja',
  titleSeparator: '/',
  titleJoiner: '',
  menu: ['表紙', '課題', '目標', 'サービス', '違い', 'カフェイン', 'レポート', '技術', 'デモ'],
  menuLabel: 'ページ移動',
  fullscreen: '全画面 (F)',
  other: { label: '한국어', href: '/' },
  reading: 'ハルイッ（HaruIt）· 韓国語で「ハル」は「一日」',
  cover: {
    chip: '中高生の睡眠・生活セルフマネジメント',
    lead: (
      <>
        睡眠・勉強・カフェインを<b>つなげて</b>見ます
      </>
    ),
    lead2: '記録で終わらず、来週変える行動を一つ見つけます',
    team: 'Team Pinion · ハン・スンヒ FE · パク・スヨン Design · チョン・ミンソ DevOps·BE · キム・セヒ BE',
    cue: 'ホイール または → キーで次へ',
  },
  problem: {
    kick: '課題',
    title: '寝不足だから/飲み、/飲むから/また/夜ふかしする',
    sleepUnit: '時間',
    sleepName: '韓国の高校生の平日睡眠',
    sleepNote: '推奨の8〜10時間より2時間以上少ない',
    scaleMin: '0時間',
    scaleGoal: '推奨 8〜10時間',
    drinkName: '高カフェイン飲料 週3回以上',
    drinkNote: '韓国の高校生の約10人に3人',
    loopName: '抜け出せない悪循環',
    loop: ['睡眠が足りない', 'カフェインで乗り切る', 'また夜ふかしする'],
    source: '出典：韓国 女性家族部「2022 青少年統計」・疾病管理庁「2025 青少年健康行動調査」',
  },
  goal: {
    chip: '私たちの目標',
    title: '自分の睡眠を、/自分で守れるように',
    sub: '青少年の睡眠の権利を守り、自己管理の力を育てます',
    steps: [
      { name: '記録', text: '睡眠・勉強・カフェイン・体調' },
      { name: '分析', text: '青少年の基準で判断' },
      { name: '提案', text: '来週変える行動を一つ' },
      { name: '実践', text: '毎日チェックして達成率を確認' },
    ],
    message: '記録だけでなく、行動が変わるように',
  },
  service: {
    kick: 'サービス',
    title: '一日を記録して、/次の行動を/見つける/Webサービス',
    features: [
      { name: 'カフェインの締切案内', text: '何時まで飲めるか、寝る時の残量' },
      { name: 'コンディションカレンダー', text: '毎日の気分と一行の振り返り' },
      { name: '集中タイマー', text: '集中した時間を計る' },
      { name: 'AI応援ボックス', text: '毎日変わる一言' },
    ],
    alt: 'HaruItのメイン画面（韓国語版）',
  },
  difference: {
    kick: '違い',
    title: '記録アプリは/たくさんあります。/HaruItは/つなげます',
    others: '私たちが調べたアプリ',
    brand: 'HaruIt',
    rows: [
      { key: '見る範囲', others: '睡眠・勉強・カフェインが別々', strong: '一日単位でつなぐ', rest: '' },
      { key: '判断基準', others: 'ほとんどが大人向け', strong: '青少年の基準', rest: ' 125mg・睡眠8〜10時間' },
      { key: '勉強との関係', others: '勉強で削った睡眠は見えない', strong: '勉強時間も', rest: 'いっしょに記録' },
      { key: 'まとめ方', others: '記録とグラフ', strong: '行動を一つ', rest: '決めて毎日チェック' },
      { key: '利用', others: '英語・有料が多い', strong: '韓国語・無料', rest: '・インストール不要' },
    ],
    note: '寝る時に残るカフェイン量を教えるアプリはすでにあります。HaruItはそこに青少年の基準、勉強、次の行動をつなげました。',
  },
  caffeine: {
    kick: '主な画面 ①',
    title: '飲む前に、/寝る時に/残る量を/見せます',
    points: [
      { title: '飲み物を選ぶとすぐ計算', text: '半減期5時間で予測' },
      { title: '寝る時に残る量', text: '50mg以上なら「睡眠に注意」' },
      { title: '1日の目安 125mg', text: '韓国の基準をグラフに赤線で表示' },
    ],
    alt: 'カフェイン記録画面（韓国語版）',
    cap: 'カフェイン記録 · エナジードリンクを選んだ状態（画面は韓国語版）',
    warnLabel: '寝る時に残るカフェイン',
    warnTag: '睡眠に注意',
    now: (amount) => <>今飲むと23:00に{amount}残ります</>,
    without: '飲まなければ20mg・50mg未満なら睡眠への影響は少なめです',
    deadline: (
      <>
        今日の締切 17:00 · 飲むと今日は160/125mg · <b>目安を超えます</b>
      </>
    ),
  },
  report: {
    kick: '主な画面 ②',
    title: '一週間を読み取り、/行動を一つ/今週の目標に',
    alt: '週間レポート画面（韓国語版）',
    pickLabel: '今週のおすすめ',
    add: '+ 今週の目標に追加',
    added: '✓ 目標に追加しました',
    cap1: '① 一週間の記録から行動を一つ提案（画面は韓国語版）',
    goalsTitle: '睡眠・学習の目標',
    goalsSub: '今日できたことをチェック',
    goals: ['カフェインは17時まで', '夜12時前にスマホを置く', '数学の問題集を毎日30分'],
    cap2: '② 毎日チェック・目標ごとの達成率',
  },
  stack: {
    kick: '作り方',
    title: '自分たちで作り、/自分たちで/デプロイして/運用しています',
    cards: [
      { items: ['React 19 · TypeScript', 'Vite'], note: 'S3 + CloudFrontで静的配信' },
      { items: ['Java 25 · Spring Boot 4', 'MySQL · Flyway'], note: 'セッション認証・テストコンテナ' },
      { items: ['AWS EC2 · Docker Compose', 'Caddy · Route 53 · SES'], note: 'Terraform · GitHub Actions CI/CD' },
      { items: ['Claude API (Haiku)', '週間コメント・応援メッセージ'], note: '禁止語フィルター・失敗時は定型文' },
    ],
    pipeLabel: 'デプロイの流れ',
    pipeline: ['mainにpush', 'arm64イメージをGHCRへ', 'SSMでEC2に配布', '状態を確認', '失敗なら前の版に戻す'],
  },
  outro: {
    chip: 'では、実際にお見せします',
    summary: (
      <>
        勉強で削った睡眠をカフェインで埋めないように、
        <br />
        <b>来週変える行動を一つ</b>見つけます。
      </>
    ),
    pills: [
      ['青少年の基準', '125mg・8〜10時間'],
      ['勉強との関係', '睡眠・勉強・カフェイン'],
      ['行動の流れ', '提案 → 目標 → チェック'],
    ],
    qrTitle: 'haruit.krのQRコード',
    qrNote: 'スマホで開けます（サービスは韓国語）',
    button: 'HaruItを開く',
  },
}
