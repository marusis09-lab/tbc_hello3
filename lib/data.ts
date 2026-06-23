export const wcFacts = {
  startDate: new Date("2026-06-11"),
  endDate: new Date("2026-07-19"),
  teams: 48,
  matches: 104,
  cities: 16,
  hosts: 3,
  slogan: "우리가 함께하는 축구의 미래",
  opening: "멕시코시티 에스타디오 아즈테카",
  final: "뉴저지 메트라이프 스타디움",
};

export const stats = [
  { value: 48, label: "참가국", suffix: "개국", color: "from-red-500 to-orange-500" },
  { value: 104, label: "총 경기 수", suffix: "경기", color: "from-green-500 to-emerald-500" },
  { value: 16, label: "개최 도시", suffix: "개", color: "from-blue-500 to-cyan-500" },
  { value: 3, label: "공동 개최국", suffix: "개국", color: "from-purple-500 to-pink-500" },
];

export interface City {
  name: string;
  country: "🇺🇸" | "🇨🇦" | "🇲🇽";
  countryName: string;
  stadium: string;
  capacity: number;
  matches: number;
}

export const hostCities: City[] = [
  { name: "뉴욕/뉴저지", country: "🇺🇸", countryName: "미국", stadium: "메트라이프 스타디움", capacity: 82500, matches: 8 },
  { name: "로스앤젤레스", country: "🇺🇸", countryName: "미국", stadium: "소파이 스타디움", capacity: 70240, matches: 8 },
  { name: "댈러스", country: "🇺🇸", countryName: "미국", stadium: "AT&T 스타디움", capacity: 80000, matches: 8 },
  { name: "샌프란시스코", country: "🇺🇸", countryName: "미국", stadium: "리바이스 스타디움", capacity: 68500, matches: 6 },
  { name: "마이애미", country: "🇺🇸", countryName: "미국", stadium: "하드록 스타디움", capacity: 65326, matches: 6 },
  { name: "시애틀", country: "🇺🇸", countryName: "미국", stadium: "루멘 필드", capacity: 69000, matches: 6 },
  { name: "보스턴", country: "🇺🇸", countryName: "미국", stadium: "질레트 스타디움", capacity: 65878, matches: 6 },
  { name: "애틀랜타", country: "🇺🇸", countryName: "미국", stadium: "메르세데스-벤츠 스타디움", capacity: 71000, matches: 6 },
  { name: "휴스턴", country: "🇺🇸", countryName: "미국", stadium: "NRG 스타디움", capacity: 72220, matches: 6 },
  { name: "캔자스시티", country: "🇺🇸", countryName: "미국", stadium: "에로헤드 스타디움", capacity: 76416, matches: 6 },
  { name: "필라델피아", country: "🇺🇸", countryName: "미국", stadium: "링컨 파이낸셜 필드", capacity: 69176, matches: 6 },
  { name: "토론토", country: "🇨🇦", countryName: "캐나다", stadium: "BMO 필드", capacity: 45736, matches: 6 },
  { name: "밴쿠버", country: "🇨🇦", countryName: "캐나다", stadium: "BC 플레이스", capacity: 54500, matches: 6 },
  { name: "멕시코시티", country: "🇲🇽", countryName: "멕시코", stadium: "에스타디오 아즈테카", capacity: 87523, matches: 6 },
  { name: "과달라하라", country: "🇲🇽", countryName: "멕시코", stadium: "에스타디오 아크론", capacity: 49850, matches: 6 },
  { name: "몬테레이", country: "🇲🇽", countryName: "멕시코", stadium: "에스타디오 BBVA", capacity: 53500, matches: 6 },
];

export interface Mascot {
  name: string;
  animal: string;
  emoji: string;
  country: string;
  description: string;
  color: string;
}

export const mascots: Mascot[] = [
  {
    name: "Maple",
    animal: "무스",
    emoji: "🦌",
    country: "캐나다",
    description: "캐나다를 상징하는 무스. 온화하고 강인한 자연의 정령으로, 팀워크와 지구력을 나타냅니다.",
    color: "from-red-700 to-red-900",
  },
  {
    name: "Zayu",
    animal: "재규어",
    emoji: "🐆",
    country: "멕시코",
    description: "멕시코 정글의 왕 재규어. 빠른 발과 날카로운 눈으로 경기장을 누비며 정열을 상징합니다.",
    color: "from-green-700 to-emerald-900",
  },
  {
    name: "Clutch",
    animal: "독수리",
    emoji: "🦅",
    country: "미국",
    description: "하늘을 지배하는 미국의 대머리독수리. 자유와 도전 정신, 승리를 향한 날카로운 집중을 나타냅니다.",
    color: "from-blue-700 to-indigo-900",
  },
];

export const tournamentStages = [
  { stage: "조별리그", games: 72, teams: 48, icon: "⚽", desc: "48개국이 12개조로 나뉘어 각 조 3경기씩 진행" },
  { stage: "32강", games: 16, teams: 32, icon: "🏆", desc: "각 조 상위 2팀 + 와일드카드 8팀 진출" },
  { stage: "16강", games: 8, teams: 16, icon: "⚡", desc: "사상 최초 토너먼트 3라운드 확장" },
  { stage: "8강", games: 4, teams: 8, icon: "🔥", desc: "쿼터파이널 — 꿈의 무대" },
  { stage: "4강", games: 2, teams: 4, icon: "💫", desc: "세미파이널 — 월드컵 최고의 매치들" },
  { stage: "결승", games: 1, teams: 2, icon: "👑", desc: "2026.7.19 뉴저지 메트라이프 스타디움" },
];
