export interface CuratedWordEntry {
  word: string;
  category: string;
  direct: string[];
  close: string[];
  indirect: string[];
}

export const CURATED_WORD_BANK: CuratedWordEntry[] = [
  {
    word: '바다',
    category: '자연',
    direct: ['파도', '바닷물', '해변', '수평선', '모래사장', '갈매기', '해수욕장', '바닷가'],
    close: ['배', '수영', '물고기', '조개', '등대', '여름', '섬', '산호', '고래', '낚시', '튜브'],
    indirect: ['여행', '하늘', '바람', '휴가', '소금', '파란색', '물', '태양', '선글라스'],
  },
  {
    word: '도서관',
    category: '장소',
    direct: ['책', '사서', '열람실', '대출', '책장', '독서', '서점', '참고서'],
    close: ['공부', '시험', '조용함', '책상', '노트', '연필', '학생', '대학교', '소설', '백과사전'],
    indirect: ['지식', '학교', '집중', '의자', '주말', '커피', '건물', '종이'],
  },
  {
    word: '우산',
    category: '생활용품',
    direct: ['비', '장마', '빗물', '양산', '우비', '손잡이', '장화'],
    close: ['날씨', '구름', '번개', '천둥', '태풍', '젖음', '가방', '현관', '물웅덩이'],
    indirect: ['하늘', '여름', '외출', '바람', '회색', '신발', '버스'],
  },
  {
    word: '커피',
    category: '음식',
    direct: ['아메리카노', '카페', '에스프레소', '카페인', '원두', '라떼', '바리스타'],
    close: ['머그컵', '얼음', '아침', '잠', '빵', '케이크', '설탕', '우유', '테이크아웃'],
    indirect: ['휴식', '직장', '향기', '쓴맛', '책', '대화', '물'],
  },
  {
    word: '기차',
    category: '교통',
    direct: ['기차역', '철도', '레일', '열차', 'KTX', '기관사', '플랫폼'],
    close: ['여행', '표', '좌석', '창문', '터널', '지하철', '짐', '캐리어', '출발'],
    indirect: ['바다', '풍경', '속도', '시계', '휴가', '도시', '지도'],
  },
  {
    word: '사과',
    category: '음식',
    direct: ['과일', '사과나무', '과수원', '빨간색', '껍질', '씨앗'],
    close: ['배', '딸기', '바나나', '포도', '주스', '잼', '아침', '비타민', '달콤함'],
    indirect: ['나무', '가을', '간식', '시장', '칼', '접시', '식탁'],
  },
  {
    word: '고양이',
    category: '동물',
    direct: ['야옹', '새끼고양이', '캣타워', '수염', '발바닥', '젤리', '집사'],
    close: ['강아지', '반려동물', '동물', '털', '생선', '우유', '낮잠', '장난감', '소파'],
    indirect: ['귀여움', '집', '친구', '밤', '눈', '창문', '가족'],
  },
  {
    word: '강아지',
    category: '동물',
    direct: ['멍멍', '산책', '목줄', '개', '꼬리', '사료', '반려견'],
    close: ['고양이', '반려동물', '동물', '공원', '간식', '뼈다귀', '주인', '털', '짖음'],
    indirect: ['가족', '친구', '운동', '집', '귀여움', '사랑', '아침'],
  },
  {
    word: '눈사람',
    category: '계절',
    direct: ['겨울', '눈', '당근', '목도리', '눈송이', '장갑', '함박눈'],
    close: ['추위', '얼음', '썰매', '스키', '크리스마스', '모자', '코트', '산타'],
    indirect: ['어린시절', '놀이', '하얀색', '공원', '손', '바람'],
  },
  {
    word: '카메라',
    category: '사물',
    direct: ['사진', '렌즈', '셔터', '플래시', '촬영', '필름', '삼각대'],
    close: ['추억', '여행', '풍경', '인물', '앨범', '스마트폰', '영상', '포즈'],
    indirect: ['예술', '빛', '기록', '휴가', '웃음', '시간', '눈'],
  },
  {
    word: '병원',
    category: '장소',
    direct: ['의사', '간호사', '환자', '진료', '주사', '약국', '응급실'],
    close: ['감기', '열', '약', '청진기', '침대', '구급차', '건강', '검진', '마스크'],
    indirect: ['아픔', '치료', '건물', '대기실', '휴식', '가족'],
  },
  {
    word: '자전거',
    category: '교통',
    direct: ['페달', '바퀴', '핸들', '안장', '헬멧', '체인', '따릉이'],
    close: ['공원', '한강', '운동', '도로', '속도', '바람', '오토바이', '킥보드'],
    indirect: ['봄', '가을', '야외', '건강', '여행', '다리', '아침'],
  },
  {
    word: '별자리',
    category: '자연',
    direct: ['별', '밤하늘', '우주', '은하수', '천문학', '망원경', '북극성'],
    close: ['달', '행성', '태양', '밤', '어둠', '신화', '유성', '캠핑'],
    indirect: ['소원', '하늘', '빛', '계절', '과학', '상상', '산'],
  },
  {
    word: '피아노',
    category: '문화',
    direct: ['건반', '악기', '연주', '악보', '클래식', '피아니스트', '음표'],
    close: ['음악', '노래', '기타', '바이올린', '콘서트', '합창', '멜로디', '학원'],
    indirect: ['예술', '소리', '감정', '무대', '연습', '손가락'],
  },
  {
    word: '라면',
    category: '음식',
    direct: ['면', '스프', '국물', '김치', '냄비', '계란', '컵라면'],
    close: ['음식', '야식', '분식', '김밥', '떡볶이', '젓가락', '뜨거움', '매움'],
    indirect: ['집', '저녁', '편의점', '캠핑', '물', '불', '배고픔'],
  },
  {
    word: '비행기',
    category: '교통',
    direct: ['공항', '여권', '승무원', '조종사', '날개', '활주로', '탑승권'],
    close: ['하늘', '구름', '여행', '해외', '수하물', '면세점', '기내식', '휴가'],
    indirect: ['속도', '지도', '바다', '도시', '사진', '설렘'],
  },
  {
    word: '벚꽃',
    category: '계절',
    direct: ['봄', '꽃잎', '꽃놀이', '분홍색', '나무', '만개', '여의도'],
    close: ['꽃', '피크닉', '산책', '바람', '따뜻함', '사진', '공원', '개나리'],
    indirect: ['계절', '하늘', '주말', '연인', '친구', '향기'],
  },
  {
    word: '시계',
    category: '사물',
    direct: ['시간', '분침', '초침', '손목시계', '알람', '벽시계', '스마트워치'],
    close: ['약속', '출근', '아침', '숫자', '배터리', '타이머', '달력'],
    indirect: ['일정', '하루', '기다림', '속도', '학교', '회사'],
  },
  {
    word: '캠핑',
    category: '문화',
    direct: ['텐트', '모닥불', '캠핑장', '침낭', '바비큐', '랜턴', '장작'],
    close: ['자연', '산', '계곡', '별', '고기', '의자', '여행', '주말'],
    indirect: ['휴식', '가족', '친구', '밤', '불', '공기'],
  },
  {
    word: '지하철',
    category: '교통',
    direct: ['전철', '지하철역', '노선도', '개찰구', '교통카드', '환승', '출퇴근'],
    close: ['버스', '승객', '에스컬레이터', '도시', '회사', '학교', '좌석'],
    indirect: ['아침', '저녁', '사람', '시간', '약속', '지도'],
  },
  {
    word: '초콜릿',
    category: '음식',
    direct: ['카카오', '달콤함', '다크초콜릿', '발렌타인데이', '사탕', '간식'],
    close: ['케이크', '쿠키', '아이스크림', '우유', '선물', '디저트', '카페'],
    indirect: ['사랑', '기분', '에너지', '피로', '갈색', '어린이'],
  },
  {
    word: '축구',
    category: '문화',
    direct: ['축구공', '골대', '골키퍼', '월드컵', '경기장', '패스', '슈팅'],
    close: ['운동', '스포츠', '선수', '심판', '유니폼', '잔디', '팀', '응원'],
    indirect: ['열정', '땀', '주말', '텔레비전', '승리', '친구'],
  },
  {
    word: '수박',
    category: '음식',
    direct: ['여름', '과일', '수박씨', '초록색', '빨간색', '화채'],
    close: ['참외', '복숭아', '시원함', '얼음', '바다', '휴가', '계곡', '간식'],
    indirect: ['더위', '냉장고', '칼', '식탁', '햇빛', '가족'],
  },
  {
    word: '달력',
    category: '사물',
    direct: ['날짜', '요일', '월', '공휴일', '기념일', '일정', '스케줄'],
    close: ['시간', '시계', '다이어리', '새해', '주말', '생일', '약속'],
    indirect: ['계획', '책상', '벽', '계절', '숫자', '학교'],
  },
  {
    word: '등산',
    category: '자연',
    direct: ['산', '정상', '등산화', '등산복', '케이블카', '약수터', '산행'],
    close: ['자연', '나무', '숲', '땀', '운동', '바람', '바위', '가을', '단풍'],
    indirect: ['건강', '주말', '풍경', '김밥', '물', '아침'],
  },
  {
    word: '불꽃놀이',
    category: '문화',
    direct: ['폭죽', '불꽃', '밤하늘', '축제', '불빛', '한강', '소음'],
    close: ['야경', '여름', '강', '사진', '사람', '기념일', '반짝임'],
    indirect: ['추억', '밤', '설렘', '음악', '빛', '하늘'],
  },
  {
    word: '냉장고',
    category: '생활용품',
    direct: ['냉동실', '얼음', '음식', '보관', '김치냉장고', '주방', '문'],
    close: ['물', '우유', '과일', '반찬', '채소', '요리', '전기', '차가움'],
    indirect: ['집', '부엌', '여름', '장보기', '마트', '생활'],
  },
  {
    word: '모래시계',
    category: '사물',
    direct: ['모래', '시간', '유리', '초', '타이머', '시계'],
    close: ['측정', '기다림', '보드게임', '흐름', '책상', '장식'],
    indirect: ['약속', '인내', '순간', '숫자', '투명함', '집중'],
  },
  {
    word: '편지',
    category: '생활용품',
    direct: ['우표', '봉투', '우체통', '우체국', '손글씨', '엽서', '답장'],
    close: ['글', '마음', '선물', '생일', '추억', '종이', '펜', '사랑'],
    indirect: ['친구', '가족', '그리움', '시간', '이야기', '책상'],
  },
  {
    word: '무지개',
    category: '자연',
    direct: ['일곱빛깔', '빨주노초파남보', '비', '하늘', '빛', '구름'],
    close: ['햇빛', '소나기', '날씨', '태양', '풍경', '다리'],
    indirect: ['희망', '행운', '동화', '사진', '아름다움', '자연'],
  },
  {
    word: '영화관',
    category: '장소',
    direct: ['영화', '팝콘', '스크린', '예매', '좌석', '콜라', '감독'],
    close: ['배우', '데이트', '주말', '티켓', '어둠', '스피커', '드라마'],
    indirect: ['감동', '웃음', '문화', '여가', '친구', '이야기'],
  },
  {
    word: '김밥',
    category: '음식',
    direct: ['김', '밥', '단무지', '시금치', '햄', '소풍', '분식'],
    close: ['라면', '떡볶이', '도시락', '점심', '참치', '계란', '김밥천국'],
    indirect: ['소풍', '여행', '학교', '등산', '간편식', '맛'],
  },
  {
    word: '스마트폰',
    category: '사물',
    direct: ['휴대폰', '화면', '앱', '충전기', '카톡', '터치', '배터리'],
    close: ['인터넷', '통화', '메시지', '카메라', '유튜브', '사진', '와이파이'],
    indirect: ['일상', '소통', '정보', '손', '게임', '시간'],
  },
  {
    word: '선풍기',
    category: '생활용품',
    direct: ['바람', '여름', '날개', '더위', '에어컨', '미풍', '회전'],
    close: ['땀', '시원함', '전기', '거실', '방', '열대야', '코드'],
    indirect: ['집', '낮잠', '계절', '소리', '공기', '수박'],
  },
  {
    word: '놀이터',
    category: '장소',
    direct: ['미끄럼틀', '그네', '시소', '모래', '어린이', '철봉', '정글짐'],
    close: ['공원', '친구', '웃음', '놀이', '아파트', '학교', '숨바꼭질'],
    indirect: ['추억', '오후', '하늘', '자전거', '가족', '소리'],
  },
  {
    word: '박물관',
    category: '장소',
    direct: ['유물', '전시', '역사', '관람', '문화재', '큐레이터', '도자기'],
    close: ['미술관', '견학', '학교', '티켓', '작품', '설명', '여행'],
    indirect: ['과거', '지식', '건물', '주말', '조용함', '사진'],
  },
  {
    word: '손전등',
    category: '사물',
    direct: ['빛', '어둠', '건전지', '불빛', '조명', '비상등'],
    close: ['밤', '캠핑', '정전', '동굴', '길', '스위치', '배터리'],
    indirect: ['탐험', '안전', '소리', '그림자', '가방', '집'],
  },
  {
    word: '낙엽',
    category: '계절',
    direct: ['가을', '단풍', '나뭇잎', '은행나무', '단풍잎', '가로수'],
    close: ['바람', '나무', '산책', '공원', '바스락', '갈색', '노란색'],
    indirect: ['계절', '추위', '하늘', '독서', '시', '길'],
  },
  {
    word: '교실',
    category: '장소',
    direct: ['칠판', '분필', '선생님', '학생', '책상', '수업', '학교'],
    close: ['공부', '시험', '친구', '교과서', '필통', '쉬는시간', '종소리'],
    indirect: ['추억', '배움', '노트', '질문', '오전', '건물'],
  },
  {
    word: '거울',
    category: '생활용품',
    direct: ['반사', '얼굴', '유리', '손거울', '전신거울', '화장대', '모습'],
    close: ['아침', '화장', '머리', '빗', '욕실', '외출', '옷'],
    indirect: ['빛', '방', '자신', '정리', '투명함', '집'],
  },
  {
    word: '떡볶이',
    category: '음식',
    direct: ['가래떡', '고추장', '어묵', '분식', '매움', '양념', '순대'],
    close: ['라면', '김밥', '튀김', '간식', '야식', '길거리', '학교앞'],
    indirect: ['친구', '맛', '빨간색', '저녁', '배고픔', '웃음'],
  },
  {
    word: '펭귄',
    category: '동물',
    direct: ['남극', '얼음', '뒤뚱뒤뚱', '물고기', '조류', '새끼펭귄'],
    close: ['추위', '눈', '바다', '수영', '동물원', '북극곰', '빙하'],
    indirect: ['겨울', '하얀색', '검정색', '자연', '동물', '여행'],
  },
  {
    word: '백팩',
    category: '생활용품',
    direct: ['가방', '책가방', '어깨끈', '지퍼', '수납', '등산가방'],
    close: ['학교', '여행', '노트북', '책', '필통', '물병', '등교'],
    indirect: ['외출', '짐', '출근', '대학생', '편리함', '걸음'],
  },
  {
    word: '별똥별',
    category: '자연',
    direct: ['유성', '소원', '밤하늘', '별', '우주', '꼬리', '빛'],
    close: ['달', '은하수', '천문대', '망원경', '새벽', '여름밤'],
    indirect: ['기적', '행운', '상상', '하늘', '바람', '자연'],
  },
  {
    word: '칫솔',
    category: '생활용품',
    direct: ['치약', '양치', '이빨', '치아', '구강', '욕실', '거품'],
    close: ['아침', '저녁', '세면대', '물', '수건', '치과', '상쾌함'],
    indirect: ['건강', '습관', '집', '여행', '청결', '잠'],
  },
];

const ENTRY_BY_NORMALIZED = new Map<string, CuratedWordEntry>(
  CURATED_WORD_BANK.map((entry) => [normalizeKoreanWord(entry.word), entry]),
);

const CATEGORY_WORDS_MAP = new Map<string, string[]>();
for (const entry of CURATED_WORD_BANK) {
  const existing = CATEGORY_WORDS_MAP.get(entry.category) ?? [];
  existing.push(entry.word);
  CATEGORY_WORDS_MAP.set(entry.category, existing);
}

const CHO = [
  'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ',
  'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
];
const JUNG = [
  'ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ',
  'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ',
];
const JONG = [
  '', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ',
  'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ',
  'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
];

export function normalizeKoreanWord(raw: string): string {
  return raw.trim().replace(/\s+/g, '').toLowerCase();
}

function decomposeHangulJamo(word: string): string[] {
  const result: string[] = [];
  for (const ch of word) {
    const code = ch.charCodeAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) {
      const offset = code - 0xac00;
      const cho = Math.floor(offset / (21 * 28));
      const jung = Math.floor((offset % (21 * 28)) / 28);
      const jong = offset % 28;
      result.push(CHO[cho], JUNG[jung]);
      if (JONG[jong]) result.push(JONG[jong]);
    } else {
      result.push(ch);
    }
  }
  return result;
}

function jaccardSimilarity(a: string[], b: string[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  const setA = new Set(a);
  const setB = new Set(b);
  let intersection = 0;
  for (const item of setA) {
    if (setB.has(item)) intersection += 1;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

function deterministicJitter(a: string, b: string, spread = 2.4): number {
  const combined = `${a}::${b}`;
  let hash = 2166136261;
  for (let i = 0; i < combined.length; i += 1) {
    hash ^= combined.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const normalized = (hash >>> 0) / 0xffffffff;
  return Math.round(normalized * spread * 10) / 10;
}

function roundToTenth(val: number): number {
  return Math.round(Math.max(0, Math.min(99.9, val)) * 10) / 10;
}

export function pickCuratedSoloWord(recentWords: string[]): string {
  const recentSet = new Set(recentWords.map(normalizeKoreanWord));
  const candidates = CURATED_WORD_BANK.filter(
    (entry) => !recentSet.has(normalizeKoreanWord(entry.word)),
  );
  const pool = candidates.length > 0 ? candidates : CURATED_WORD_BANK;
  const picked = pool[Math.floor(Math.random() * pool.length)];
  return picked.word;
}

export function pickCuratedCandidateWords(excludeWords: string[], count = 5): string[] {
  const excludeNorms = excludeWords.map(normalizeKoreanWord);
  const fullExcludeSet = new Set(excludeNorms);
  const latestBatchSet = new Set(excludeNorms.slice(-count));

  const shuffle = <T,>(items: T[]): T[] => [...items].sort(() => Math.random() - 0.5);

  const primaryPool = shuffle(
    CURATED_WORD_BANK.filter((entry) => !fullExcludeSet.has(normalizeKoreanWord(entry.word))),
  );
  const secondaryPool = shuffle(
    CURATED_WORD_BANK.filter(
      (entry) =>
        fullExcludeSet.has(normalizeKoreanWord(entry.word)) &&
        !latestBatchSet.has(normalizeKoreanWord(entry.word)),
    ),
  );
  const fallbackPool = shuffle(CURATED_WORD_BANK);

  const picked: string[] = [];
  const pickedNorms = new Set<string>();
  const usedCategories = new Set<string>();

  const tryAddFrom = (pool: CuratedWordEntry[], preferDiverseCategory: boolean) => {
    for (const entry of pool) {
      if (picked.length >= count) break;
      const norm = normalizeKoreanWord(entry.word);
      if (pickedNorms.has(norm)) continue;
      if (preferDiverseCategory && usedCategories.has(entry.category)) continue;
      picked.push(entry.word);
      pickedNorms.add(norm);
      usedCategories.add(entry.category);
    }
  };

  tryAddFrom(primaryPool, true);
  tryAddFrom(primaryPool, false);
  tryAddFrom(secondaryPool, true);
  tryAddFrom(secondaryPool, false);
  tryAddFrom(fallbackPool, false);

  return picked.slice(0, count);
}

/**
 * Deterministic Korean associative + morphological similarity scorer
 * used when running in built-in (keyless) mode on static hosting.
 */
export function scoreBuiltInWordAssociation(
  targetWord: string,
  hintWord: string,
): { score: number; reason: string } {
  const targetNorm = normalizeKoreanWord(targetWord);
  const hintNorm = normalizeKoreanWord(hintWord);

  if (targetNorm === hintNorm) {
    return { score: 100, reason: '정답 단어와 완전 일치' };
  }

  const targetEntry = ENTRY_BY_NORMALIZED.get(targetNorm);
  const hintEntry = ENTRY_BY_NORMALIZED.get(hintNorm);

  // 1. Direct curated association check (forward or reverse)
  if (targetEntry) {
    if (targetEntry.direct.some((w) => normalizeKoreanWord(w) === hintNorm)) {
      return {
        score: roundToTenth(92.0 + deterministicJitter(targetNorm, hintNorm, 5.5)),
        reason: '내장 연상 · 핵심 연관어',
      };
    }
    if (targetEntry.close.some((w) => normalizeKoreanWord(w) === hintNorm)) {
      return {
        score: roundToTenth(74.0 + deterministicJitter(targetNorm, hintNorm, 12.0)),
        reason: '내장 연상 · 밀접한 상황',
      };
    }
    if (targetEntry.indirect.some((w) => normalizeKoreanWord(w) === hintNorm)) {
      return {
        score: roundToTenth(50.0 + deterministicJitter(targetNorm, hintNorm, 15.0)),
        reason: '내장 연상 · 간접 연상',
      };
    }
  }

  if (hintEntry) {
    if (hintEntry.direct.some((w) => normalizeKoreanWord(w) === targetNorm)) {
      return {
        score: roundToTenth(90.5 + deterministicJitter(targetNorm, hintNorm, 5.0)),
        reason: '내장 연상 · 핵심 연관어',
      };
    }
    if (hintEntry.close.some((w) => normalizeKoreanWord(w) === targetNorm)) {
      return {
        score: roundToTenth(72.0 + deterministicJitter(targetNorm, hintNorm, 11.0)),
        reason: '내장 연상 · 밀접한 상황',
      };
    }
    if (hintEntry.indirect.some((w) => normalizeKoreanWord(w) === targetNorm)) {
      return {
        score: roundToTenth(48.0 + deterministicJitter(targetNorm, hintNorm, 13.0)),
        reason: '내장 연상 · 간접 연상',
      };
    }
  }

  // 2. Shared semantic category or overlapping bridge keywords
  if (targetEntry && hintEntry && targetEntry.category === hintEntry.category) {
    return {
      score: roundToTenth(63.0 + deterministicJitter(targetNorm, hintNorm, 12.0)),
      reason: `내장 연상 · 같은 주제(${targetEntry.category})`,
    };
  }

  if (targetEntry && hintEntry) {
    const targetBag = new Set(
      [...targetEntry.direct, ...targetEntry.close, ...targetEntry.indirect].map(
        normalizeKoreanWord,
      ),
    );
    const hintBag = [...hintEntry.direct, ...hintEntry.close, ...hintEntry.indirect].map(
      normalizeKoreanWord,
    );
    const shared = hintBag.filter((w) => targetBag.has(w)).length;
    if (shared > 0) {
      return {
        score: roundToTenth(Math.min(68.0, 42.0 + shared * 8.0 + deterministicJitter(targetNorm, hintNorm, 4.0))),
        reason: '내장 연상 · 공통 연결어',
      };
    }
  }

  // 3. Reverse search: if hint shares keywords with targetEntry via any bank entry
  if (targetEntry) {
    const sameCategoryWords = CATEGORY_WORDS_MAP.get(targetEntry.category) ?? [];
    if (sameCategoryWords.some((w) => normalizeKoreanWord(w) === hintNorm)) {
      return {
        score: roundToTenth(62.0 + deterministicJitter(targetNorm, hintNorm, 9.0)),
        reason: `내장 연상 · 같은 주제(${targetEntry.category})`,
      };
    }
  }

  // 4. Substring / syllable / jamo similarity (great for compound Korean nouns & Setter mode!)
  if (targetNorm.includes(hintNorm) || hintNorm.includes(targetNorm)) {
    const ratio =
      Math.min(targetNorm.length, hintNorm.length) /
      Math.max(targetNorm.length, hintNorm.length);
    return {
      score: roundToTenth(76.0 + ratio * 16.0),
      reason: '내장 연상 · 포함 어근 일치',
    };
  }

  const targetChars = [...targetNorm];
  const hintChars = [...hintNorm];
  const charSim = jaccardSimilarity(targetChars, hintChars);
  const jamoSim = jaccardSimilarity(
    decomposeHangulJamo(targetNorm),
    decomposeHangulJamo(hintNorm),
  );

  if (charSim >= 0.25) {
    return {
      score: roundToTenth(52.0 + charSim * 28.0 + deterministicJitter(targetNorm, hintNorm, 3.0)),
      reason: '내장 연상 · 공통 음절 포함',
    };
  }

  const baseScore =
    6.0 +
    jamoSim * 26.0 +
    charSim * 20.0 +
    deterministicJitter(targetNorm, hintNorm, 7.5);
  const clamped = roundToTenth(Math.min(43.9, baseScore));

  return {
    score: clamped,
    reason: clamped >= 24 ? '내장 연상 · 약한 어감 접점' : '내장 모드 · 의미 접점 약함',
  };
}
