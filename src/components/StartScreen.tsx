import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  KeyRound,
  Loader2,
  Lock,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import type { WordChainEngineMode } from '../services/wordChainApi';

interface StartScreenProps {
  isStartingSolo: boolean;
  isStartingSetter: boolean;
  errorMessage: string | null;
  engineMode: WordChainEngineMode;
  hasBrowserKey: boolean;
  setterCandidates: string[];
  isLoadingCandidates: boolean;
  candidatesError: string | null;
  onRefreshCandidates: () => void;
  onStartSolo: () => void;
  onStartSetter: (customWord: string) => void;
  onClearError: () => void;
  onOpenApiKeyModal: () => void;
}

export function StartScreen({
  isStartingSolo,
  isStartingSetter,
  errorMessage,
  engineMode,
  hasBrowserKey,
  setterCandidates,
  isLoadingCandidates,
  candidatesError,
  onRefreshCandidates,
  onStartSolo,
  onStartSetter,
  onClearError,
  onOpenApiKeyModal,
}: StartScreenProps) {
  const [selectedWord, setSelectedWord] = useState<string>('');

  const isBusy = isStartingSolo || isStartingSetter;

  // Reset selected candidate whenever the 5-word list refreshes
  useEffect(() => {
    setSelectedWord((prev) => (prev && setterCandidates.includes(prev) ? prev : ''));
  }, [setterCandidates]);

  const handleSetterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const chosen = selectedWord.trim();
    if (!chosen || isBusy || isLoadingCandidates) return;
    onStartSetter(chosen);
  };

  const engineLabel =
    engineMode === 'backend'
      ? '서버 AI 연결됨 · 자동 채점'
      : engineMode === 'client-ai'
        ? '브라우저 Gemini API 키 적용됨 · AI 채점'
        : '내장 한국어 단어·연상 엔진 · 키 없이 바로 플레이';

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <section className="mx-auto max-w-2xl text-center">
        <span className="inline-block rounded bg-white/10 px-2.5 py-0.5 font-mono text-xs font-bold tracking-wider text-[#6B61FF]">
          WORD LOGIC CHALLENGE
        </span>
        <h1 className="arcade-hero-title mt-3 -rotate-1 text-4xl font-bold leading-tight sm:text-5xl [text-wrap:balance]">
          단어의 의미 결을 따라 정답을 찾으세요
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base [text-wrap:balance]">
          힌트 단어를 입력하면 한국어 연상·의미 채점 기준에 따라 유사도를 0%에서 100%로 계산합니다.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-white/75">
          <span className="font-semibold text-[#FFD21E]">{engineLabel}</span>
          {engineMode !== 'backend' && (
            <>
              <span aria-hidden="true" className="text-white/30">·</span>
              <button
                type="button"
                onClick={onOpenApiKeyModal}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border-2 border-[#2B2857] bg-[#1D1B3D] px-3.5 py-2 text-xs font-extrabold text-white shadow-[0_3px_0_#15132d] transition-colors hover:border-[#6B61FF] hover:text-[#FFD21E] whitespace-nowrap shrink-0"
              >
                <KeyRound className="h-3.5 w-3.5 text-[#FFD21E]" aria-hidden="true" />
                <span>{hasBrowserKey ? 'API 키 관리' : 'Gemini API 키 설정'}</span>
              </button>
            </>
          )}
        </div>
      </section>

      {errorMessage && (
        <div
          role="alert"
          className="mx-auto mt-6 max-w-3xl rounded-2xl border-2 border-rose-400 bg-rose-500/15 px-4 py-3 text-sm font-semibold text-rose-100"
        >
          {errorMessage}
        </div>
      )}

      <section
        aria-label="게임 모드 선택"
        className="mt-8 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2"
      >
        {/* Solo Play (AI Setter) */}
        <div className="arcade-card flex flex-col justify-between rounded-[24px] p-6 sm:p-7">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#FFD21E]">
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>AI 자동 출제</span>
            </div>
            <h2 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
              솔로 플레이 (AI 출제)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              AI가 일상 속 한국어 일반 명사 중 무작위로 정답 단어 1개를 선정합니다.
              혼자서 어휘력과 추리력을 시험해보기에 가장 좋습니다.
            </p>
          </div>

          <div className="mt-8">
            <button
              type="button"
              disabled={isBusy}
              onClick={() => {
                onClearError();
                onStartSolo();
              }}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#FFD21E] px-5 py-3 text-sm font-extrabold text-[#121026] shadow-[0_4px_0_#9E7D00] transition-all duration-150 hover:bg-[#FF61D2] hover:shadow-[0_4px_0_#A62983] active:translate-y-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD21E] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap"
            >
              {isStartingSolo ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>정답 단어를 고르는 중...</span>
                </>
              ) : (
                <>
                  <span>솔로 플레이 시작</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Setter Mode: Pick 1 of 5 AI-suggested words with Refresh */}
        <div className="arcade-card flex flex-col justify-between rounded-[24px] p-6 sm:p-7">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#FF61D2]">
              <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>AI 추천 5선 · 마스킹 보호</span>
            </div>
            <h2 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
              출제자 모드
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              AI가 추천하는 5개의 예시 단어 중 하나를 골라 출제하세요.
              마음에 드는 단어가 없으면 새로고침으로 5개를 모두 바꿀 수 있습니다.
            </p>
          </div>

          <form onSubmit={handleSetterSubmit} className="mt-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-[#FFD21E]">
                예시 단어 5개 중 1개 선택
              </span>
              <button
                type="button"
                disabled={isBusy || isLoadingCandidates}
                onClick={() => {
                  onClearError();
                  setSelectedWord('');
                  onRefreshCandidates();
                }}
                aria-label="예시 단어 5개 새로고침"
                className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border-2 border-[#2B2857] bg-[#121026] px-3 py-1.5 text-xs font-extrabold text-white transition-colors hover:border-[#6B61FF] hover:text-[#FFD21E] focus-visible:outline-2 focus-visible:outline-[#FFD21E] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 text-[#FF61D2] ${isLoadingCandidates ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>{isLoadingCandidates ? '교체 중...' : '새로고침'}</span>
              </button>
            </div>

            {isLoadingCandidates ? (
              <div
                aria-live="polite"
                className="grid grid-cols-2 gap-2 sm:grid-cols-3"
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <div
                    key={idx}
                    className={`flex min-h-11 items-center justify-center rounded-xl border-2 border-[#2B2857] bg-[#121026]/80 px-3 py-2 text-xs text-white/40 ${
                      idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                    }`}
                  >
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#6B61FF]" aria-hidden="true" />
                  </div>
                ))}
              </div>
            ) : candidatesError && setterCandidates.length === 0 ? (
              <div
                role="alert"
                className="space-y-2.5 rounded-xl border-2 border-rose-400/80 bg-rose-500/10 p-3.5 text-center text-xs text-rose-100"
              >
                <p>{candidatesError}</p>
                <button
                  type="button"
                  onClick={onRefreshCandidates}
                  className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-xl bg-[#FFD21E] px-3.5 py-1.5 text-xs font-extrabold text-[#121026] shadow-[0_3px_0_#9E7D00] hover:bg-[#FF61D2] whitespace-nowrap"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>다시 불러오기</span>
                </button>
              </div>
            ) : (
              <div
                role="radiogroup"
                aria-label="출제할 예시 단어 5개"
                className="grid grid-cols-2 gap-2 sm:grid-cols-3"
              >
                {setterCandidates.map((word, idx) => {
                  const isSelected = selectedWord === word;
                  return (
                    <button
                      key={`${word}-${idx}`}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={isBusy}
                      onClick={() => {
                        if (errorMessage) onClearError();
                        setSelectedWord(word);
                      }}
                      className={`flex min-h-11 items-center justify-center gap-1.5 rounded-xl border-2 px-3 py-2 text-sm font-extrabold transition-all focus-visible:outline-2 focus-visible:outline-[#FFD21E] disabled:cursor-not-allowed disabled:opacity-55 whitespace-nowrap ${
                        idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                      } ${
                        isSelected
                          ? 'border-[#FFD21E] bg-[#FFD21E] text-[#121026] shadow-[0_3px_0_#9E7D00]'
                          : 'border-[#2B2857] bg-[#121026] text-white hover:border-[#6B61FF] hover:text-[#FFD21E]'
                      }`}
                    >
                      {isSelected && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                      <span className="truncate">{word}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {candidatesError && setterCandidates.length > 0 && (
              <p role="alert" className="text-xs font-semibold text-rose-300">
                {candidatesError}
              </p>
            )}

            <button
              type="submit"
              disabled={isBusy || isLoadingCandidates || !selectedWord}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#6B61FF] px-5 py-3 text-sm font-extrabold text-white shadow-[0_4px_0_#433AB5] transition-all duration-150 hover:bg-[#FF61D2] hover:text-[#121026] hover:shadow-[0_4px_0_#A62983] active:translate-y-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD21E] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
            >
              {isStartingSetter ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>정답을 숨기는 중...</span>
                </>
              ) : (
                <>
                  <span>
                    {selectedWord ? `'${selectedWord}' 출제 시작` : '추천 단어를 선택하세요'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        </div>
      </section>

      {/* Clean unboxed similarity legend */}
      <section
        aria-label="유사도 색상 기준"
        className="mt-10 border-t-2 border-[#2B2857] pt-7"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-xs font-bold text-[#FFD21E]">
            유사도 게이지 안내
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/80">
            <div className="flex items-center gap-2">
              <span className="h-2 w-5 rounded-full bg-[#FF61D2]" aria-hidden="true" />
              <span className="font-mono tabular-nums text-[#FF61D2]">90%+ / 70%+</span>
              <span className="text-white/70">핵심 연관어 · 밀접한 관련</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-5 rounded-full bg-[#FFD21E]" aria-hidden="true" />
              <span className="font-mono tabular-nums text-[#FFD21E]">45–69%</span>
              <span className="text-white/70">간접 연상</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-5 rounded-full bg-white/40" aria-hidden="true" />
              <span className="font-mono tabular-nums text-white/60">45% 미만</span>
              <span className="text-white/70">약한 연결 · 무관함</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
