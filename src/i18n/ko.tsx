import type { ReactNode } from 'react'

/** 화면에 보이는 모든 문구. ja.tsx는 이 구조를 그대로 따라야 빌드가 된다. */
export const ko = {
  htmlLang: 'ko',
  titleSeparator: ' ',
  titleJoiner: ' ',
  menu: ['처음', '문제', '목표', '서비스', '차이점', '카페인', '리포트', '기술', '시연'],
  menuLabel: '장면 이동',
  fullscreen: '전체화면 (F)',
  other: { label: '日本語', href: '/ja' },
  reading: '',
  cover: {
    chip: '청소년 수면 · 생활 자기관리',
    lead: (
      <>
        잠 · 공부 · 카페인을 <b>연결해서</b> 봅니다
      </>
    ) as ReactNode,
    lead2: '기록에서 끝나지 않고, 다음 주에 바꿀 행동 하나까지',
    team: 'Team Pinion · 한승희 FE · 박수영 Design · 전민서 DevOps·BE · 김세희 BE',
    cue: '휠 또는 → 키로 넘기기',
  },
  problem: {
    kick: '문제',
    title: '잠이 모자라서 마시고, 마셔서 또 늦게 잡니다',
    sleepUnit: '시간',
    sleepName: '고등학생 평일 평균 수면',
    sleepNote: '권장 8~10시간보다 2시간 넘게 부족',
    scaleMin: '0시간',
    scaleGoal: '권장 8~10시간',
    drinkName: '고카페인 음료 주 3회 이상',
    drinkNote: '고등학생 10명 중 3명',
    loopName: '끊기지 않는 고리',
    loop: ['잠이 모자란다', '카페인으로 버틴다', '또 늦게 잔다'],
    source: '출처: 여성가족부 「2022 청소년 통계」 · 질병관리청 「2025 청소년건강행태조사」',
  },
  goal: {
    chip: '우리의 목표',
    title: '청소년이 자기 잠을 스스로 지키게',
    sub: '청소년 수면권 보장과 자기관리 역량 강화',
    steps: [
      { name: '기록', text: '잠 · 공부 · 카페인 · 컨디션' },
      { name: '분석', text: '청소년 기준으로 판단' },
      { name: '제안', text: '다음 주에 바꿀 행동 하나' },
      { name: '실천', text: '매일 체크하고 달성률 확인' },
    ],
    message: '기록이 아니라, 행동이 바뀌게',
  },
  service: {
    kick: '서비스',
    title: '하루를 기록하고, 다음 행동을 찾는 웹 서비스',
    features: [
      { name: '카페인 마감 안내', text: '언제까지 마셔도 되는지, 잘 때 얼마나 남는지' },
      { name: '컨디션 캘린더', text: '하루 기분과 한 줄 회고' },
      { name: '집중 타이머', text: '집중한 시간 재기' },
      { name: 'AI 응원함', text: '매일 바뀌는 하루 한 마디' },
    ],
    alt: '하루잇 메인 화면: 카페인 마감 배너, 컨디션 캘린더, 집중 타이머, AI 응원함',
  },
  difference: {
    kick: '차이점',
    title: '기록하는 앱은 많습니다. 하루잇은 연결합니다',
    others: '저희가 찾아본 앱들',
    brand: '하루잇',
    rows: [
      { key: '보는 범위', others: '수면 · 공부 · 카페인을 따로', strong: '하루 단위로 연결', rest: '해서' },
      { key: '판단 기준', others: '대부분 성인 기준', strong: '청소년 기준', rest: ' 카페인 125mg · 수면 8~10시간' },
      { key: '공부 맥락', others: '공부하느라 줄인 잠은 안 보임', strong: '공부 시간까지', rest: ' 함께 기록' },
      { key: '마무리', others: '기록과 그래프', strong: '행동 하나', rest: '를 정해 매일 체크' },
      { key: '이용', others: '영어 · 유료가 많음', strong: '한국어 · 무료', rest: ' · 설치 없는 웹' },
    ],
    note: '잠들 때 남는 카페인을 알려 주는 앱은 이미 있어요. 하루잇은 거기에 청소년 기준, 공부, 다음 행동을 이었습니다.',
  },
  caffeine: {
    kick: '핵심 화면 ①',
    title: '마시기 전에, 잠들 때 남을 양을 보여 줍니다',
    points: [
      { title: '음료를 고르면 바로 계산', text: '반감기 5시간 기준 예측' },
      { title: '잠들 때 남는 양', text: '50mg 이상이면 ‘수면 방해 주의’' },
      { title: '하루 권고 125mg', text: '그래프에 빨간 선으로 표시' },
    ],
    alt: '카페인 기록 화면: 음료 선택, 요일별 카페인 그래프와 권고 125mg 선',
    cap: '카페인 기록 · 에너지음료를 고른 상태',
    warnLabel: '잠들 때 남는 카페인',
    warnTag: '수면 방해 주의',
    now: (amount: ReactNode): ReactNode => (
      <>
        지금 마시면 23:00에 {amount}이 남아요
      </>
    ),
    without: '안 마시면 20mg · 50mg 미만이면 잠에 영향이 적어요',
    deadline: (
      <>
        오늘 마감 17:00 · 마시면 오늘 160/125mg · <b>권고량 초과</b>
      </>
    ) as ReactNode,
  },
  report: {
    kick: '핵심 화면 ②',
    title: '일주일을 읽고, 행동 하나를 이번 주 목표로',
    alt: '주간 리포트: 학습·수면 그래프, AI 분석 코멘트, 이번 주 추천 목표',
    pickLabel: '이번 주 추천 목표',
    add: '+ 이번 주 목표로 추가',
    added: '✓ 목표에 추가됨',
    cap1: '① 일주일 기록을 읽고 행동 하나를 제안',
    goalsTitle: '수면 학습 목표',
    goalsSub: '오늘 지킨 것 체크',
    goals: ['카페인은 오후 5시 전에만 마시기', '밤 12시 전에 휴대폰 내려놓기', '수학 문제집 하루 30분'],
    cap2: '② 매일 체크 · 목표마다 달성률',
  },
  stack: {
    kick: '만든 방법',
    title: '직접 만들고, 직접 배포해 운영합니다',
    cards: [
      { items: ['React 19 · TypeScript', 'Vite'], note: 'S3 + CloudFront 정적 배포' },
      { items: ['Java 25 · Spring Boot 4', 'MySQL · Flyway'], note: '세션 인증 · 테스트 컨테이너' },
      { items: ['AWS EC2 · Docker Compose', 'Caddy · Route 53 · SES'], note: 'Terraform · GitHub Actions CI/CD' },
      { items: ['Claude API (Haiku)', '주간 코멘트 · 응원 메시지'], note: '금지어 필터 · 실패 시 기본 문구' },
    ],
    pipeLabel: '배포 흐름',
    pipeline: ['main에 push', 'GHCR에 arm64 이미지', 'SSM으로 EC2 배포', '상태 확인', '실패하면 이전 이미지로 롤백'],
  },
  outro: {
    chip: '이제 직접 보여 드릴게요',
    summary: (
      <>
        공부하느라 줄인 잠을 카페인으로 메우지 않게,
        <br />
        <b>다음 주에 바꿀 행동 하나</b>를 찾아 줍니다.
      </>
    ) as ReactNode,
    pills: [
      ['청소년 기준', '125mg · 8~10시간'],
      ['공부 맥락', '잠 · 공부 · 카페인'],
      ['행동 루프', '제안 → 목표 → 체크'],
    ],
    qrTitle: 'haruit.kr QR 코드',
    qrNote: '폰 카메라로 바로 써 보기',
    button: '하루잇 써보기',
  },
}

export type Copy = typeof ko
