import { useEffect } from 'react';
import { compileStringToKeystrokes } from '../engine/keystrokeCompiler.js';
import { REFERENCE_TABS } from '../data/examples.js';
import { KeyChip } from './KeyChip.jsx';

export function ReferenceModal({
  isOpen,
  onClose,
  activeTab,
  setActiveTab,
  onPick,
  activeText,
  allGroups = [],
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentGroups =
    activeTab === 'juktakkhor'
      ? allGroups.filter((g) => g.id === 'juktakkhor' || g.id === 'juktakkhor-words')
      : allGroups.filter((g) => g.id === activeTab);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Bijoy character reference"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 md:p-6 animate-modal-backdrop"
      onClick={onClose}
    >
      <div
        className="max-w-4xl w-full max-h-[85vh] surface-panel rounded-2xl flex flex-col overflow-hidden animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-white/[0.08] bg-[#141414] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 flex-wrap" role="tablist">
            {REFERENCE_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`font-bangla px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer flex items-center gap-2 select-none ${
                    isSelected
                      ? 'bg-white/[0.12] text-white border border-white/[0.18]'
                      : 'bg-transparent hover:bg-white/[0.05] text-muted-foreground hover:text-zinc-200 border border-transparent'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="text-xs opacity-65 font-mono">{tab.sub}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reference modal"
            className="w-9 h-9 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-muted-foreground hover:text-white flex items-center justify-center text-sm transition-colors cursor-pointer ml-auto"
            title="Close (Esc)"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-6">
          {currentGroups.map((group) => (
            <div key={group.id} className="flex flex-col gap-3">
              <div className="flex items-baseline gap-2.5">
                <h3 className="font-bangla text-lg font-semibold text-zinc-100">{group.title}</h3>
                <span className="text-xs text-muted-foreground">{group.subtitle}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                {group.items.map((item) => {
                  const keys = compileStringToKeystrokes(item.text, 'visual');
                  const isActive = activeText === item.text;

                  return (
                    <button
                      key={item.text}
                      type="button"
                      onClick={() => {
                        onPick(item.text);
                        onClose();
                      }}
                      className={`surface-card text-left p-3 rounded-xl cursor-pointer flex flex-col justify-between gap-2 select-none ${
                        isActive
                          ? '!bg-[hsl(var(--success)/0.1)] !border-[hsl(var(--success)/0.55)]'
                          : ''
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2 w-full">
                        <span className="font-bangla text-2xl font-bold text-white tracking-wide">
                          {item.text}
                        </span>
                        {item.name && (
                          <span className="font-bangla text-xs text-muted-foreground shrink-0">
                            {item.name}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-1">
                        {keys.map((k, i) => (
                          <KeyChip key={i} label={k.label} />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-white/[0.08] bg-[#141414] px-4 py-2.5 text-xs text-muted-foreground flex items-center justify-between">
          <span>Click any character to practice it immediately on the keyboard</span>
          <span className="font-mono">Esc to close</span>
        </div>
      </div>
    </div>
  );
}
