import { useEffect, useState, type FormEvent } from 'react';
import { Eye, EyeOff, KeyRound, Trash2, X } from 'lucide-react';
import type { WordChainEngineMode } from '../services/wordChainApi';

interface ApiKeyModalProps {
  open: boolean;
  engineMode: WordChainEngineMode;
  currentKey: string;
  onSaveKey: (key: string) => void;
  onClearKey: () => void;
  onClose: () => void;
}

export function ApiKeyModal({
  open,
  engineMode,
  currentKey,
  onSaveKey,
  onClearKey,
  onClose,
}: ApiKeyModalProps) {
  const [draft, setDraft] = useState(currentKey);
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    if (open) {
      setDraft(currentKey);
      setShowKey(false);
    }
  }, [open, currentKey]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) {
      onClearKey();
    } else {
      onSaveKey(cleaned);
    }
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gemini-key-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="arcade-panel w-full max-w-md rounded-3xl p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#6B61FF] text-white shadow-[0_3px_0_#433AB5]">
              <KeyRound className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="gemini-key-modal-title" className="text-base font-black text-white sm:text-lg">
                말결 AI 엔진 설정
              </h2>
              <p className="text-xs font-semibold text-[#FFD21E]">
                {engineMode === 'backend'
                  ? '현재 서버 AI가 연결되어 있습니다'
                  : currentKey
                    ? '브라우저 Gemini API 키 적용됨'
                    : '키 미입력 — 내장 단어·출제자 모드'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="창 닫기"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#2B2857] bg-[#121026] text-white/75 transition-colors hover:border-[#FFD21E] hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-white/80 sm:text-sm">
          GitHub Pages 같은 정적 웹 환경에서는 개인 Gemini API 키를 브라우저에 저장하면
          실시간 AI 출제와 정밀 채점이 동작합니다. 키를 비워 두면 내장 한국어 단어와
          2인 출제자 모드로 바로 플레이할 수 있습니다.
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <label htmlFor="gemini-api-key-input" className="block text-xs font-bold text-white/80">
              Gemini API 키 (브라우저 localStorage 저장)
            </label>
            <div className="relative mt-1.5">
              <input
                id="gemini-api-key-input"
                type={showKey ? 'text' : 'password'}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="AIza..."
                autoComplete="off"
                spellCheck={false}
                className="min-h-11 w-full rounded-2xl border-2 border-[#2B2857] bg-[#121026] py-2.5 pl-3.5 pr-12 font-mono text-sm text-white placeholder:text-white/35 focus:border-[#6B61FF] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowKey((prev) => !prev)}
                aria-label={showKey ? 'API 키 숨기기' : 'API 키 보기'}
                className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-white/70 transition-colors hover:bg-[#6B61FF] hover:text-white"
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {currentKey && (
              <button
                type="button"
                onClick={() => {
                  onClearKey();
                  onClose();
                }}
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border-2 border-[#2B2857] bg-[#121026] px-4 py-2 text-xs font-extrabold text-rose-300 shadow-[0_3px_0_#15132d] transition-colors hover:border-rose-400 whitespace-nowrap"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>키 삭제</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-2xl border-2 border-[#2B2857] bg-[#121026] px-4 py-2 text-xs font-extrabold text-white shadow-[0_3px_0_#15132d] transition-colors hover:border-[#6B61FF] whitespace-nowrap"
            >
              취소
            </button>
            <button
              type="submit"
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-2xl bg-[#FFD21E] px-4 py-2 text-xs font-black text-[#121026] shadow-[0_4px_0_#9E7D00] transition-all hover:brightness-105 active:translate-y-[2px] active:shadow-[0_2px_0_#9E7D00] whitespace-nowrap"
            >
              저장하기
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
