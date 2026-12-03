import {
  normalizeKoreanWord,
  pickCuratedCandidateWords,
  pickCuratedSoloWord,
  scoreBuiltInWordAssociation,
} from '../data/wordChainBank';
import type {
  GameMode,
  GiveUpResponse,
  GuessAnswerResponse,
  HintEntry,
  StartGameResponse,
  SubmitHintResponse,
} from '../types';

export type WordChainEngineMode = 'backend' | 'client-ai' | 'client-local';

const API_KEY_STORAGE_KEY = 'brain_survival_gemini_api_key';
const BACKEND_PROBE_TIMEOUT_MS = 2500;
const BACKEND_REQUEST_TIMEOUT_MS = 18000;
const BROWSER_GEMINI_TIMEOUT_MS = 10000;
const BROWSER_GEMINI_MODELS = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'] as const;

const SOLO_THEMES = [
  '자연과 풍경',
  '음식과 요리',
  '일상 생활용품',
  '동물',
  '식물과 꽃',
  '장소와 공간',
  '교통과 탈것',
  '날씨와 기상',
  '스포츠와 운동',
  '음악과 악기',
  '예술과 문화',
  '직업',
  '우주와 천체',
  '건축과 도시',
  '가구와 인테리어',
  '의류와 패션',
  '학용품과 문구',
  '주방 도구',
  '계절과 시간',
  '바다와 해변',
  '산과 숲',
  '여행과 휴가',
  '감정과 마음',
  '과학과 도구',
];

const RUBRIC_SYSTEM_INSTRUCTION = `당신은 한국어 단어 연상·의미 유사도 추리 게임 '말결'의 전문 채점관입니다.
정답 단어와 힌트 단어 사이의 한국어 의미적·상황적·연상적 거리를 아래 5단계 채점 기준표에 따라 0.0 ~ 99.9점으로 정교하게 채점하세요. (정답과 완전히 같은 단어는 클라이언트에서 100점으로 처리하므로 99.9 이하만 부여)

[5단계 한국어 연상·의미 채점 기준표]
1. 90.0 ~ 99.9점 (핵심 연관어 · 동의어/직접 연상)
   - 정답의 동의어, 유의어, 반의어, 핵심 구성 요소, 또는 한국인이 정답을 들었을 때 즉시 떠올리는 1순위 짝꿍 단어.
   - 예(정답 '바다'): '파도'(95.5), '해변'(94.0), '바닷물'(96.5), '수평선'(92.0), '모래사장'(91.5), '갈매기'(90.5)
2. 70.0 ~ 89.9점 (동일 범주 · 밀접한 상황)
   - 같은 상위 개념에 속하거나 같은 장소·상황에서 흔히 함께 쓰이는 관련성이 매우 높은 단어.
   - 예(정답 '바다'): '배'(84.0), '수영'(82.5), '물고기'(85.0), '조개'(80.0), '등대'(83.0), '여름'(74.0)
3. 45.0 ~ 69.9점 (간접 연상 · 중간 연결고리)
   - 한두 단계를 거쳐 자연스럽게 연상되거나, 공통 속성(색·감각·행동·배경)을 공유하는 단어.
   - 예(정답 '바다'): '여행'(62.0), '하늘'(58.0), '바람'(56.5), '휴가'(64.0), '소금'(65.0), '파란색'(55.0)
4. 20.0 ~ 44.9점 (약한 연결 · 주변 배경)
   - 억지스럽지는 않으나 직접 연결하기엔 거리가 먼 추상적·부분적 접점.
   - 예(정답 '바다'): '지도'(34.0), '신발'(26.0), '카메라'(31.0), '시간'(22.0)
5. 0.0 ~ 19.9점 (무관함)
   - 의미적·상황적 접점이 거의 없는 단어.
   - 예(정답 '바다'): '연필'(8.0), '냉장고'(11.0), '수학'(5.0), '키보드'(4.0)

[채점 원칙]
- 실제 한국인 체감에 맞게 점수를 후하게 보정하세요. 일상에서 자연스럽게 함께 떠오르면 70점 이상, 한 단계 연상이 가능하면 45점 이상을 부여하세요.
- 소수점 첫째 자리까지 섬세하게 구분해 순위 변별력이 생기도록 채점하세요.
- reason은 이 점수를 준 근거를 15자 이내 한국어로 간결하게 작성하되, 정답 단어나 그 글자를 직접 노출하는 스포일러는 절대 금지입니다 (예: "핵심 자연 현상 짝꿍", "같은 장소·활동 연관", "공통 분위기 간접 연상", "의미 접점 거의 없음").`;

interface ClientWordSession {
  id: string;
  mode: GameMode;
  targetWord: string;
  targetNormalized: string;
  hintCount: number;
  answerAttempts: number;
  hintsByNormalized: Map<string, HintEntry>;
  finished: boolean;
  won: boolean;
  engine: Exclude<WordChainEngineMode, 'backend'>;
}

const clientSessions = new Map<string, ClientWordSession>();
const recentClientSoloWords: string[] = [];

let cachedBackendAvailable: boolean | null = null;
let cachedServerHasKey = false;

function makeClientId(prefix = ''): string {
  const randomPart =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}${randomPart}`;
}

export function sanitizeDisplayWord(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ');
}

function stripJsonFence(text: string): string {
  return text
    .replace(/```(?:json)?\s*/gi, '')
    .replace(/```/g, '')
    .trim();
}

function safeParseJsonObject<T>(rawText: string): T | null {
  const cleaned = stripJsonFence(rawText);
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const objectMatch = cleaned.match(/\{[\s\S]*\}/);
    if (objectMatch) {
      try {
        return JSON.parse(objectMatch[0]) as T;
      } catch {
        return null;
      }
    }
    return null;
  }
}

export function getStoredGeminiApiKey(): string {
  try {
    return window.localStorage.getItem(API_KEY_STORAGE_KEY)?.trim() ?? '';
  } catch {
    return '';
  }
}

export function saveStoredGeminiApiKey(rawKey: string): string {
  const cleaned = rawKey.trim();
  try {
    if (cleaned) {
      window.localStorage.setItem(API_KEY_STORAGE_KEY, cleaned);
    } else {
      window.localStorage.removeItem(API_KEY_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota/privacy mode errors
  }
  return cleaned;
}

export function clearStoredGeminiApiKey(): void {
  try {
    window.localStorage.removeItem(API_KEY_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function getEffectiveEngineMode(): WordChainEngineMode {
  if (cachedBackendAvailable && cachedServerHasKey) {
    return 'backend';
  }
  if (getStoredGeminiApiKey()) {
    return 'client-ai';
  }
  return 'client-local';
}

export function isBackendDetected(): boolean {
  return Boolean(cachedBackendAvailable && cachedServerHasKey);
}

export async function probeWordChainBackend(): Promise<WordChainEngineMode> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), BACKEND_PROBE_TIMEOUT_MS);

  try {
    const res = await fetch('/api/config', {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    const text = await res.text();
    const parsed = safeParseJsonObject<{ hasServerKey?: unknown }>(text);

    if (res.ok && parsed && typeof parsed.hasServerKey === 'boolean') {
      cachedBackendAvailable = true;
      cachedServerHasKey = parsed.hasServerKey;
    } else {
      cachedBackendAvailable = false;
      cachedServerHasKey = false;
    }
  } catch {
    cachedBackendAvailable = false;
    cachedServerHasKey = false;
  } finally {
    window.clearTimeout(timer);
  }

  return getEffectiveEngineMode();
}

class StaticHostFallbackError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'StaticHostFallbackError';
  }
}

async function postBackendJson<T>(
  url: string,
  body: Record<string, unknown>,
  timeoutMs = BACKEND_REQUEST_TIMEOUT_MS,
): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    const rawText = await res.text();
    const parsed = safeParseJsonObject<T & { error?: unknown }>(rawText);

    // Static hosting (GitHub Pages, etc.) responds with HTTP 404/405 or HTML (index.html / error page)
    if (!parsed || res.status === 404 || res.status === 405) {
      if (!parsed && (res.status === 404 || res.status === 405 || res.status === 200 || res.status >= 400)) {
        throw new StaticHostFallbackError(`[HTTP ${res.status}] 정적 호스팅 환경 감지`);
      }
      if (res.status === 405) {
        throw new StaticHostFallbackError('[HTTP 405] 백엔드 미지원 정적 호스팅');
      }
    }

    if (!res.ok) {
      const serverMsg =
        parsed && typeof parsed.error === 'string' && parsed.error.trim()
          ? parsed.error.trim()
          : '요청 처리에 실패했습니다.';

      // If Express backend has no GEMINI_API_KEY configured, allow browser fallback seamlessly
      if (res.status === 500 && serverMsg.includes('GEMINI_API_KEY')) {
        throw new StaticHostFallbackError(serverMsg);
      }

      throw new Error(
        serverMsg.startsWith('[HTTP ') ? serverMsg : `[HTTP ${res.status}] ${serverMsg}`,
      );
    }

    if (!parsed) {
      throw new StaticHostFallbackError('백엔드 JSON 응답 없음');
    }

    return parsed;
  } catch (err) {
    if (err instanceof StaticHostFallbackError) {
      throw err;
    }
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('서버 응답 시간이 초과되었습니다 (18초). 다시 시도해 주세요.');
    }
    if (err instanceof TypeError) {
      // Network failure / offline -> fall back to client engine
      throw new StaticHostFallbackError(err.message);
    }
    throw err;
  } finally {
    window.clearTimeout(timer);
  }
}

async function callBrowserGeminiJson<T>(
  prompt: string,
  systemInstruction?: string,
): Promise<T> {
  const apiKey = getStoredGeminiApiKey();
  if (!apiKey) {
    throw new Error('브라우저 Gemini API 키가 설정되지 않았습니다.');
  }

  let lastError: Error | null = null;

  for (let i = 0; i < BROWSER_GEMINI_MODELS.length; i += 1) {
    const model = BROWSER_GEMINI_MODELS[i];
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), BROWSER_GEMINI_TIMEOUT_MS);

    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const payload: Record<string, unknown> = {
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
        },
      };
      if (systemInstruction) {
        payload.systemInstruction = {
          parts: [{ text: systemInstruction }],
        };
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const rawText = await res.text();
      const parsedBody = safeParseJsonObject<{
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        error?: { message?: string; status?: string; code?: number };
      }>(rawText);

      if (!res.ok) {
        const apiErrMsg = parsedBody?.error?.message ?? `HTTP ${res.status} 오류`;
        if ((res.status === 404 || res.status === 400) && i < BROWSER_GEMINI_MODELS.length - 1 && apiErrMsg.toLowerCase().includes('model')) {
          lastError = new Error(apiErrMsg);
          continue;
        }
        if (res.status === 400 || res.status === 401 || res.status === 403) {
          throw new Error(
            `[Gemini ${res.status}] API 키가 유효하지 않거나 권한이 없습니다. 키 설정을 확인해 주세요.`,
          );
        }
        if (res.status === 429) {
          throw new Error('[Gemini 429] API 요청 한도를 초과했습니다. 잠시 후 다시 시도해 주세요.');
        }
        throw new Error(`[Gemini ${res.status}] ${apiErrMsg}`);
      }

      const textOut =
        parsedBody?.candidates?.[0]?.content?.parts
          ?.map((part) => part.text ?? '')
          .join('')
          .trim() ?? '';

      const jsonResult = safeParseJsonObject<T>(textOut);
      if (!jsonResult) {
        throw new Error('AI 응답을 JSON으로 해석하지 못했습니다. 다시 시도해 주세요.');
      }
      return jsonResult;
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw new Error('Gemini API 응답 시간이 초과되었습니다 (10초). 다시 시도해 주세요.');
      }
      lastError = err instanceof Error ? err : new Error('Gemini API 호출 중 오류가 발생했습니다.');
      if (i === BROWSER_GEMINI_MODELS.length - 1) {
        throw lastError;
      }
    } finally {
      window.clearTimeout(timer);
    }
  }

  throw lastError ?? new Error('Gemini API 호출에 실패했습니다.');
}

async function generateSoloWordWithBrowserGemini(): Promise<string> {
  const theme = SOLO_THEMES[Math.floor(Math.random() * SOLO_THEMES.length)];
  const avoidList = recentClientSoloWords.length > 0 ? recentClientSoloWords.join(', ') : '없음';
  const prompt = `한국어 단어 유사도 추리 게임의 정답으로 사용할 일반 명사 1개를 선정해줘.
주제 힌트: ${theme}
조건:
- 누구나 일상에서 잘 아는 한국어 일반 명사 1개 (2~4글자 권장, 띄어쓰기 없이 한 단어)
- 고유명사, 브랜드명, 줄임말, 신조어, 전문 학술 용어 제외
- 최근 출제된 다음 단어는 절대 제외: ${avoidList}
반드시 {"word": "단어"} 형태의 JSON으로만 응답해줘.`;

  const data = await callBrowserGeminiJson<{ word?: unknown }>(prompt);
  const parsedWord =
    typeof data.word === 'string'
      ? sanitizeDisplayWord(data.word).replace(/\s+/g, '')
      : '';

  if (!parsedWord || parsedWord.length < 1 || parsedWord.length > 12) {
    throw new Error('AI가 정답 단어를 올바른 형식으로 생성하지 못했습니다.');
  }

  recentClientSoloWords.push(parsedWord);
  if (recentClientSoloWords.length > 40) {
    recentClientSoloWords.shift();
  }
  return parsedWord;
}

async function generateCandidatesWithBrowserGemini(excludeWords: string[]): Promise<string[]> {
  const shuffledThemes = [...SOLO_THEMES].sort(() => Math.random() - 0.5).slice(0, 5);
  const cleanExcludes = excludeWords
    .map((w) => sanitizeDisplayWord(w).replace(/\s+/g, ''))
    .filter(Boolean)
    .slice(-40);
  const excludeSet = new Set(cleanExcludes.map(normalizeKoreanWord));
  const avoidCombined = [...new Set([...cleanExcludes, ...recentClientSoloWords])].slice(-45);
  const avoidList = avoidCombined.length > 0 ? avoidCombined.join(', ') : '없음';

  const prompt = `한국어 단어 유사도 추리 게임 '말결'의 출제자 모드에서 출제자가 선택할 서로 다른 주제의 한국어 일반 명사 후보 7개를 추천해줘.
주제 힌트: ${shuffledThemes.join(', ')}
조건:
- 누구나 일상에서 잘 아는 한국어 일반 명사 (2~4글자 권장, 띄어쓰기 없이 한 단어)
- 서로 의미나 범주가 겹치지 않도록 다양하게 구성
- 고유명사, 브랜드명, 줄임말, 신조어, 전문 학술 용어 제외
- 다음 단어는 절대 제외: ${avoidList}
반드시 {"words": ["단어1", "단어2", "단어3", "단어4", "단어5", "단어6", "단어7"]} 형태의 JSON으로만 응답해줘.`;

  const data = await callBrowserGeminiJson<{ words?: unknown }>(prompt);
  const rawList = Array.isArray(data.words) ? data.words : [];

  const seen = new Set<string>();
  const picked: string[] = [];

  for (const item of rawList) {
    if (typeof item !== 'string') continue;
    const clean = sanitizeDisplayWord(item).replace(/\s+/g, '');
    if (!clean || clean.length < 1 || clean.length > 12) continue;
    const norm = normalizeKoreanWord(clean);
    if (seen.has(norm) || excludeSet.has(norm)) continue;
    seen.add(norm);
    picked.push(clean);
    if (picked.length === 5) break;
  }

  if (picked.length < 5) {
    for (const item of rawList) {
      if (typeof item !== 'string') continue;
      const clean = sanitizeDisplayWord(item).replace(/\s+/g, '');
      if (!clean || clean.length < 1 || clean.length > 12) continue;
      const norm = normalizeKoreanWord(clean);
      if (seen.has(norm)) continue;
      seen.add(norm);
      picked.push(clean);
      if (picked.length === 5) break;
    }
  }

  if (picked.length < 5) {
    throw new Error('AI가 추천 단어 5개를 올바른 형식으로 생성하지 못했습니다. 다시 시도해 주세요.');
  }

  return picked;
}

async function scoreHintWithBrowserGemini(
  targetWord: string,
  hintWord: string,
): Promise<{ score: number; reason: string }> {
  const prompt = `정답 단어: "${targetWord}"
힌트 단어: "${hintWord}"
위 5단계 기준표에 따라 유사도 점수(score, 0.0~99.9 숫자)와 짧은 이유(reason, 15자 이내 한국어)를 {"score": 숫자, "reason": "이유"} 형태의 JSON으로 반환하세요.`;

  const data = await callBrowserGeminiJson<{ score?: unknown; reason?: unknown }>(
    prompt,
    RUBRIC_SYSTEM_INSTRUCTION,
  );

  if (!Number.isFinite(Number(data.score))) {
    throw new Error('AI가 유사도 점수를 올바른 형식으로 계산하지 못했습니다.');
  }

  const clamped = Math.max(0, Math.min(99.9, Number(data.score)));
  const rounded = Math.round(clamped * 10) / 10;
  const rawReason =
    typeof data.reason === 'string'
      ? data.reason.trim().replace(/\s+/g, ' ').slice(0, 24)
      : '';

  return {
    score: rounded,
    reason: rawReason || 'AI 의미 연상 분석 완료',
  };
}

async function startClientSession(
  mode: GameMode,
  customWord?: string,
): Promise<StartGameResponse & { engine: WordChainEngineMode }> {
  const hasBrowserKey = Boolean(getStoredGeminiApiKey());
  let targetWord = '';
  let engine: Exclude<WordChainEngineMode, 'backend'> = hasBrowserKey
    ? 'client-ai'
    : 'client-local';

  if (mode === 'setter') {
    const rawCustom = sanitizeDisplayWord(customWord ?? '');
    if (!rawCustom) {
      throw new Error('정답 단어를 입력해 주세요.');
    }
    if (rawCustom.length > 20) {
      throw new Error('정답 단어는 20자 이내로 입력해 주세요.');
    }
    targetWord = rawCustom;
  } else if (hasBrowserKey) {
    targetWord = await generateSoloWordWithBrowserGemini();
  } else {
    targetWord = pickCuratedSoloWord(recentClientSoloWords);
    recentClientSoloWords.push(targetWord);
    if (recentClientSoloWords.length > 40) {
      recentClientSoloWords.shift();
    }
    engine = 'client-local';
  }

  const sessionId = makeClientId('local-');
  clientSessions.set(sessionId, {
    id: sessionId,
    mode,
    targetWord,
    targetNormalized: normalizeKoreanWord(targetWord),
    hintCount: 0,
    answerAttempts: 0,
    hintsByNormalized: new Map(),
    finished: false,
    won: false,
    engine,
  });

  return {
    sessionId,
    mode,
    maskedCount: Math.max(2, Math.min(8, targetWord.length)),
    engine,
  };
}

export async function fetchSetterWordCandidates(
  excludeWords: string[] = [],
): Promise<{ words: string[]; engine: WordChainEngineMode }> {
  const cleanExcludes = excludeWords
    .map((w) => sanitizeDisplayWord(w).replace(/\s+/g, ''))
    .filter(Boolean)
    .slice(-40);

  if (cachedBackendAvailable !== false) {
    try {
      const data = await postBackendJson<{ words?: unknown }>('/api/game/candidates', {
        excludeWords: cleanExcludes,
      });
      const words = Array.isArray(data.words)
        ? data.words
            .filter((w): w is string => typeof w === 'string')
            .map((w) => sanitizeDisplayWord(w))
            .filter(Boolean)
            .slice(0, 5)
        : [];

      if (words.length !== 5) {
        throw new Error('서버에서 추천 단어 5개를 불러오지 못했습니다.');
      }

      cachedBackendAvailable = true;
      cachedServerHasKey = true;
      return { words, engine: 'backend' };
    } catch (err) {
      if (!(err instanceof StaticHostFallbackError)) {
        throw err;
      }
      cachedBackendAvailable = false;
      cachedServerHasKey = false;
    }
  }

  if (getStoredGeminiApiKey()) {
    const words = await generateCandidatesWithBrowserGemini(cleanExcludes);
    return { words, engine: 'client-ai' };
  }

  const words = pickCuratedCandidateWords(cleanExcludes, 5);
  return { words, engine: 'client-local' };
}

export async function startWordChainGame(params: {
  mode: GameMode;
  customWord?: string;
}): Promise<StartGameResponse & { engine: WordChainEngineMode }> {
  const { mode, customWord } = params;

  if (cachedBackendAvailable !== false) {
    try {
      const data = await postBackendJson<StartGameResponse>('/api/game/start', {
        mode,
        ...(customWord !== undefined ? { customWord } : {}),
      });
      cachedBackendAvailable = true;
      cachedServerHasKey = true;
      return { ...data, engine: 'backend' };
    } catch (err) {
      if (!(err instanceof StaticHostFallbackError)) {
        throw err;
      }
      cachedBackendAvailable = false;
      cachedServerHasKey = false;
    }
  }

  return startClientSession(mode, customWord);
}

export async function submitWordChainHint(params: {
  sessionId: string;
  word: string;
}): Promise<SubmitHintResponse> {
  const { sessionId, word } = params;
  const rawWord = sanitizeDisplayWord(word);

  if (!sessionId.startsWith('local-')) {
    return postBackendJson<SubmitHintResponse>('/api/game/hint', {
      sessionId,
      word: rawWord,
    });
  }

  const session = clientSessions.get(sessionId);
  if (!session) {
    throw new Error('진행 중인 게임을 찾을 수 없습니다. 새 게임을 시작해 주세요.');
  }
  if (session.finished) {
    throw new Error('이미 종료된 게임입니다.');
  }
  if (!rawWord) {
    throw new Error('힌트 단어를 입력해 주세요.');
  }
  if (rawWord.length > 25) {
    throw new Error('단어는 25자 이내로 입력해 주세요.');
  }

  const normalized = normalizeKoreanWord(rawWord);
  const existing = session.hintsByNormalized.get(normalized);
  if (existing) {
    return {
      hint: existing,
      alreadyTried: true,
      hintCount: session.hintCount,
      answerAttempts: session.answerAttempts,
    };
  }

  const isExactMatch = normalized === session.targetNormalized;
  let similarity = 100;
  let reason = '정답 단어와 완전 일치';

  if (!isExactMatch) {
    if (getStoredGeminiApiKey()) {
      const scored = await scoreHintWithBrowserGemini(session.targetWord, rawWord);
      similarity = scored.score;
      reason = scored.reason;
    } else {
      const scored = scoreBuiltInWordAssociation(session.targetWord, rawWord);
      similarity = scored.score;
      reason = scored.reason;
    }
  }

  session.hintCount += 1;
  const hint: HintEntry = {
    id: makeClientId('hint-'),
    word: rawWord,
    similarity,
    rawCosine: Math.round((similarity / 100) * 1000) / 1000,
    reason,
    order: session.hintCount,
    isExactMatch,
  };
  session.hintsByNormalized.set(normalized, hint);

  return {
    hint,
    alreadyTried: false,
    hintCount: session.hintCount,
    answerAttempts: session.answerAttempts,
  };
}

export async function guessWordChainAnswer(params: {
  sessionId: string;
  word: string;
}): Promise<GuessAnswerResponse> {
  const { sessionId, word } = params;
  const rawWord = sanitizeDisplayWord(word);

  if (!sessionId.startsWith('local-')) {
    return postBackendJson<GuessAnswerResponse>('/api/game/guess', {
      sessionId,
      word: rawWord,
    });
  }

  const session = clientSessions.get(sessionId);
  if (!session) {
    throw new Error('진행 중인 게임을 찾을 수 없습니다. 새 게임을 시작해 주세요.');
  }
  if (session.finished) {
    throw new Error('이미 종료된 게임입니다.');
  }
  if (!rawWord) {
    throw new Error('정답 후보 단어를 입력해 주세요.');
  }

  session.answerAttempts += 1;
  const isCorrect = normalizeKoreanWord(rawWord) === session.targetNormalized;

  if (isCorrect) {
    session.finished = true;
    session.won = true;
    return {
      correct: true,
      guess: rawWord,
      targetWord: session.targetWord,
      hintCount: session.hintCount,
      answerAttempts: session.answerAttempts,
      totalAttempts: session.hintCount + session.answerAttempts,
    };
  }

  return {
    correct: false,
    guess: rawWord,
    hintCount: session.hintCount,
    answerAttempts: session.answerAttempts,
    totalAttempts: session.hintCount + session.answerAttempts,
  };
}

export async function giveUpWordChainGame(params: {
  sessionId: string;
}): Promise<GiveUpResponse> {
  const { sessionId } = params;

  if (!sessionId.startsWith('local-')) {
    return postBackendJson<GiveUpResponse>('/api/game/give-up', {
      sessionId,
    });
  }

  const session = clientSessions.get(sessionId);
  if (!session) {
    throw new Error('진행 중인 게임을 찾을 수 없습니다.');
  }

  session.finished = true;
  session.won = false;

  return {
    targetWord: session.targetWord,
    hintCount: session.hintCount,
    answerAttempts: session.answerAttempts,
    totalAttempts: session.hintCount + session.answerAttempts,
  };
}
