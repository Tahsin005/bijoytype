import { useState, useEffect } from 'react';
import { useKeyboardEngine } from './hooks/useKeyboardEngine.js';
import { Keyboard } from './components/Keyboard.jsx';
import { ExampleList } from './components/ExampleList.jsx';
import { ReferenceModal } from './components/ReferenceModal.jsx';
import { AmbientBackground } from './components/AmbientBackground.jsx';
import { EXAMPLE_GROUPS, REFERENCE_TABS } from './data/examples.js';
import { getRecommendedShiftKey } from './engine/layoutData.js';
import { areBengaliStringsEquivalent } from './engine/compositionEngine.js';

function detectIsMobile() {
  if (typeof window === 'undefined') return false;

  const ua = navigator.userAgent || navigator.vendor || window.opera || '';
  const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i.test(ua);
  const isIPad = /Macintosh/i.test(ua) && navigator.maxTouchPoints > 1;
  const isSmallScreen = window.innerWidth < 1024 || (window.screen && window.screen.width < 1024);
  const isTouchOnly = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

  return isMobileUA || isIPad || isTouchOnly || isSmallScreen;
}

export default function App() {
  const [isMobile, setIsMobile] = useState(detectIsMobile);
  const [modalTab, setModalTab] = useState(null); // 'kar' | 'vowels' | 'juktakkhor' | 'signs' | null

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(detectIsMobile());
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  const {
    text,
    physicalLayer,
    pressedKeys,
    capsLockOn,
    targetPrompt,
    setTargetPrompt,
    targetKeystrokes,
    processKey,
    clearBuffer,
    handleKeyDown,
    handleKeyUp,
    history,
  } = useKeyboardEngine({ inputOrder: 'visual' });

  useEffect(() => {
    if (isMobile) return;

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [isMobile, handleKeyDown, handleKeyUp]);

  if (isMobile) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-6 relative">
        <AmbientBackground />
        <div className="max-w-md w-full surface-panel rounded-2xl p-6 md:p-8 text-center flex flex-col items-center gap-5">
          <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-zinc-300">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>

          <div className="flex flex-col gap-1">
            <h1 className="font-bangla text-xl font-bold text-white tracking-tight">
              ল্যাপটপ বা কম্পিউটার প্রয়োজন
            </h1>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Desktop or Laptop Required
            </p>
          </div>

          <p className="font-bangla text-sm text-zinc-300 leading-relaxed">
            বিজয় কীবোর্ড টাইপিং প্র্যাকটিসের জন্য একটি ফিজিক্যাল (হার্ডওয়্যার) কীবোর্ড প্রয়োজন। মোবাইল ফোনে অন-স্ক্রিন কিবোর্ড দিয়ে এটি ব্যবহার করা সম্ভব নয়।
          </p>

          <p className="text-sm text-muted-foreground leading-relaxed border-t border-white/[0.08] pt-4">
            This typing trainer requires a physical ANSI keyboard to practice touch typing. Please open this page on a desktop or laptop.
          </p>
        </div>
      </div>
    );
  }

  const typed = history.map((h) => h.input);
  const wrongAt = typed.findIndex((t, i) => {
    const expected = targetKeystrokes[i];
    return !expected || expected.code !== t.code || expected.layer !== t.layer;
  });
  const done = Boolean(targetPrompt) && text !== '' && areBengaliStringsEquivalent(text, targetPrompt);
  const isWrong = Boolean(targetPrompt) && !done && wrongAt !== -1;
  const nextKey = targetPrompt && !done && !isWrong ? targetKeystrokes[typed.length] : null;

  const modifierCodes = [];
  if (nextKey?.shift) modifierCodes.push(getRecommendedShiftKey(nextKey.code));
  if (nextKey?.altgr) modifierCodes.push('AltRight');

  const pickExample = (word) => {
    clearBuffer();
    setTargetPrompt(word);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stopPractice = () => {
    clearBuffer();
    setTargetPrompt('');
  };

  return (
    <div className="min-h-screen text-foreground relative selection:bg-primary/25 selection:text-white">
      <AmbientBackground />

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-8 flex flex-col gap-6 relative z-10">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-zinc-300">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M7 16h10" />
              </svg>
            </div>
            <div className="flex items-baseline gap-2.5">
              <h1 className="font-bangla text-2xl md:text-3xl font-bold text-white tracking-tight">
                বিজয়টাইপ
              </h1>
              <span className="font-mono text-xs text-muted-foreground">
                bijoytype
              </span>
            </div>
          </div>

          <nav className="flex items-center gap-1 flex-wrap" aria-label="Character reference">
            {REFERENCE_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setModalTab(tab.id)}
                className="font-bangla px-3 py-1.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer select-none"
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </header>

        <section className="surface-panel p-4 md:p-5 rounded-2xl flex flex-col gap-3">
          {targetPrompt && (
            <div className="flex items-center justify-between gap-3 pb-1">
              <div className="flex items-baseline gap-3">
                <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                  Target
                </span>
                <span className="font-bangla text-2xl md:text-3xl font-bold text-white">
                  {targetPrompt}
                </span>
              </div>
              <button
                type="button"
                onClick={stopPractice}
                className="text-xs px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}

          <div className="min-h-[68px] px-4 py-3.5 rounded-xl bg-[#0c0c0c] border border-white/[0.07] flex items-center">
            {text ? (
              <span className="font-bangla text-2xl md:text-3xl text-zinc-100 break-all">
                {text}
              </span>
            ) : (
              <span className="text-base text-muted-foreground">
                Start typing on your physical keyboard, or pick a word below…
              </span>
            )}
            <span className="inline-block w-0.5 h-7 bg-primary animate-pulse ml-1" />
          </div>

          <div className="flex items-center justify-between gap-3 text-sm flex-wrap">
            <div className="flex items-center gap-3 flex-wrap min-h-[28px]">
              {done && (
                <span className="text-[hsl(var(--success))] font-semibold flex items-center gap-1.5">
                  ✓ সঠিক! (Correct!)
                </span>
              )}
              {isWrong && (
                <span className="text-[hsl(var(--destructive))] font-medium">
                  ভুল কী — press Backspace to fix
                </span>
              )}
              {nextKey && (
                <span className="text-zinc-300 flex items-center gap-2">
                  <span className="text-muted-foreground text-xs">Next key:</span>
                  <kbd className="px-2 py-0.5 rounded-md bg-[hsl(var(--success)/0.14)] border border-[hsl(var(--success)/0.55)] font-mono text-[hsl(var(--success))] text-xs font-medium">
                    {nextKey.label}
                  </kbd>
                </span>
              )}
              {capsLockOn && (
                <span className="text-amber-300 text-xs px-2.5 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/25">
                  Caps Lock ON
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={clearBuffer}
              disabled={!text}
              className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] disabled:opacity-40 disabled:pointer-events-none border border-white/[0.08] text-zinc-300 hover:text-white transition-colors cursor-pointer text-xs font-medium"
            >
              Clear
            </button>
          </div>
        </section>

        <section className="flex flex-col gap-2">
          <Keyboard
            layer={physicalLayer}
            pressedKeys={pressedKeys}
            targetCode={nextKey?.code}
            modifierCodes={modifierCodes}
            onKeyClick={(code) => processKey(code)}
          />

          <div className="flex items-center justify-between text-xs text-muted-foreground px-1 flex-wrap gap-2">
            <span className="flex items-center gap-3 flex-wrap">
              <span>Center = Normal</span>
              <span>·</span>
              <span>Top-left = Shift</span>
              <span>·</span>
              <span className="text-sky-400/90">Bottom-right = Right Alt (AltGr)</span>
            </span>
            <span className="hidden sm:inline">
              Tactile bumps on F &amp; J
            </span>
          </div>
        </section>

        <section className="mt-2 flex flex-col gap-4">
          <div className="flex items-baseline justify-between border-b border-white/[0.08] pb-3">
            <h2 className="text-xl font-semibold tracking-tight text-white">
              Practice Examples
            </h2>
            <span className="text-xs text-muted-foreground hidden sm:inline">
              Click any word or letter to practice
            </span>
          </div>

          <ExampleList
            groups={EXAMPLE_GROUPS}
            onPick={pickExample}
            activeText={targetPrompt}
          />
        </section>

        <ReferenceModal
          isOpen={Boolean(modalTab)}
          onClose={() => setModalTab(null)}
          activeTab={modalTab || 'kar'}
          setActiveTab={setModalTab}
          onPick={pickExample}
          activeText={targetPrompt}
          allGroups={EXAMPLE_GROUPS}
        />
      </div>
    </div>
  );
}
