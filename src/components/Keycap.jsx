import { memo } from 'react';
import { FINGER_INFO, ENRICHED_LAYOUT } from '../engine/layoutData.js';

export const Keycap = memo(function Keycap({
  keyConfig,
  activeLayer = 'normal',
  isPressed = false,
  isTarget = false,
  isModifierRequired = false,
  isDisabled = false,
  onClick,
  showFingerColors = true,
}) {
  const { code, width = 1.0, label, bump, finger: explicitFinger } = keyConfig;
  const layoutDef = ENRICHED_LAYOUT[code];

  const fingerCode = layoutDef?.finger || explicitFinger || 'TH';
  const fingerInfo = FINGER_INFO[fingerCode] || FINGER_INFO.TH;

  const normalOut = layoutDef?.layers?.normal?.displayLabel || '';
  const shiftOut = layoutDef?.layers?.shift?.displayLabel || '';
  const altgrOut = layoutDef?.layers?.altgr?.displayLabel || '';
  const altgrShiftOut = layoutDef?.layers?.altgrShift?.displayLabel || '';
  const latinLegend = layoutDef?.latin || label || '';

  let centerLabel = normalOut;
  if (activeLayer === 'shift' && shiftOut) {
    centerLabel = shiftOut;
  } else if (activeLayer === 'altgr' && altgrOut) {
    centerLabel = altgrOut;
  } else if (activeLayer === 'altgrShift' && altgrShiftOut) {
    centerLabel = altgrShiftOut;
  }

  let stateClasses =
    'bg-[#1c1c1c] hover:bg-[#242424] text-zinc-100 border-white/[0.08] hover:border-white/[0.16] shadow-[0_2px_0_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.06)]';

  if (isDisabled) {
    stateClasses =
      'bg-[#141414] text-zinc-600 border-white/[0.04] cursor-not-allowed opacity-40';
  } else if (isPressed) {
    stateClasses =
      'bg-amber-500/20 text-amber-200 border-amber-400/75 translate-y-[1px] shadow-none';
  } else if (isTarget) {
    stateClasses =
      'bg-[hsl(var(--success)/0.16)] text-emerald-100 border-[hsl(var(--success)/0.85)] ring-1 ring-[hsl(var(--success)/0.75)] shadow-[0_0_16px_hsl(var(--success)/0.25)]';
  } else if (isModifierRequired) {
    stateClasses =
      'bg-white/[0.12] text-white border-white/50 ring-1 ring-white/40';
  }

  return (
    <button
      type="button"
      onClick={() => onClick && onClick(code)}
      style={{
        flexGrow: width,
        flexShrink: 0,
        flexBasis: 0,
        borderBottomColor: showFingerColors && !isPressed ? fingerInfo.color : undefined,
        borderBottomWidth: showFingerColors ? '2px' : '1px',
      }}
      className={`relative select-none h-14 md:h-16 rounded-lg border transition-all duration-100 flex flex-col justify-between p-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 cursor-pointer ${stateClasses}`}
      title={`${code} (${fingerInfo.name})`}
    >
      <div className="flex justify-between items-start w-full text-[11px] leading-none">
        <span className="font-bangla text-zinc-400 font-medium truncate max-w-[50%]">
          {shiftOut}
        </span>
        {altgrShiftOut && (
          <span className="font-bangla text-sky-300/70 text-[10px] leading-none">
            {altgrShiftOut}
          </span>
        )}
      </div>

      <div className="flex-1 flex items-center justify-center -my-1">
        {centerLabel ? (
          <span className="font-bangla text-base md:text-xl font-bold tracking-normal">
            {centerLabel}
          </span>
        ) : (
          <span className="text-[11px] md:text-xs text-zinc-400 font-medium font-display">
            {label || code}
          </span>
        )}
      </div>

      <div className="flex justify-between items-end w-full text-[10px] md:text-[11px] leading-none">
        <span className="font-mono text-zinc-500 font-medium uppercase">
          {latinLegend}
        </span>
        <span className="font-bangla text-sky-400/90 text-[11px] font-medium">
          {altgrOut}
        </span>
      </div>

      {bump && <div className="keycap-bump" />}
    </button>
  );
});
