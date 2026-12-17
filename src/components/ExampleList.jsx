import { useState } from 'react';
import { compileStringToKeystrokes } from '../engine/keystrokeCompiler.js';
import { KeyChip } from './KeyChip.jsx';

export function ExampleList({ groups, onPick, activeText }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredGroups =
    selectedCategory === 'all'
      ? groups
      : groups.filter((g) => g.id === selectedCategory);

  const categoryTabs = [
    { id: 'all', label: 'সব' },
    ...groups.map((g) => ({ id: g.id, label: g.title })),
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-1.5 flex-wrap" role="tablist" aria-label="Practice categories">
        {categoryTabs.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(cat.id)}
              className={`font-bangla px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer select-none ${
                isActive
                  ? 'bg-white/[0.12] text-white border border-white/[0.18]'
                  : 'bg-transparent hover:bg-white/[0.05] text-muted-foreground hover:text-zinc-200 border border-transparent'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-8">
        {filteredGroups.map((group) => (
          <section key={group.id} className="flex flex-col gap-3">
            <div className="flex items-baseline gap-2.5">
              <h3 className="font-bangla text-lg font-semibold tracking-tight text-zinc-100">
                {group.title}
              </h3>
              <span className="text-xs text-muted-foreground">
                {group.subtitle}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
              {group.items.map((item) => {
                const keys = compileStringToKeystrokes(item.text, 'visual');
                const isActive = activeText === item.text;

                return (
                  <button
                    key={item.text}
                    type="button"
                    onClick={() => onPick(item.text)}
                    className={`surface-card text-left p-3.5 rounded-xl cursor-pointer flex flex-col justify-between gap-2.5 select-none ${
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
          </section>
        ))}
      </div>
    </div>
  );
}
