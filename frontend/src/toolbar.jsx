import { useState } from 'react';
import { DraggableNode } from './draggableNode';
import {
  LuLogIn, LuSparkles, LuSend, LuScrollText,
  LuGlobe, LuBraces, LuTimer, LuBookOpen, LuImage,
  LuChevronDown, LuChevronUp,
} from 'react-icons/lu';

const coreNodes = [
  { type: 'customInput',  label: 'Input',   icon: LuLogIn },
  { type: 'llm',          label: 'LLM',     icon: LuSparkles },
  { type: 'customOutput', label: 'Output',  icon: LuSend },
  { type: 'text',         label: 'Text',    icon: LuScrollText },
];

const extraNodes = [
  { type: 'apiCall',      label: 'API Call',     icon: LuGlobe },
  { type: 'jsonParser',   label: 'JSON',         icon: LuBraces },
  { type: 'rateLimiter',  label: 'Rate Limit',   icon: LuTimer },
  { type: 'knowledge',    label: 'Knowledge',    icon: LuBookOpen },
  { type: 'media',        label: 'Media',        icon: LuImage },
];

export const PipelineToolbar = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="flex flex-1 flex-col gap-3 rounded-3xl border border-[rgba(89,71,37,0.14)] bg-(--color-panel) p-3 text-center shadow-[0_18px_50px_rgba(15,19,26,0.08)] md:flex-row md:items-center md:gap-4 md:text-left">
      <div className="md:min-w-56">
        <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-(--color-brown)">
          Building blocks
        </p>
        <h2 className="font-title text-2xl leading-none tracking-tighter text-(--color-ink)">
          Drag to compose
        </h2>
      </div>

      <div className="h-px w-full bg-[rgba(89,71,37,0.14)] md:h-12 md:w-px" />

      <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3 md:flex md:flex-wrap">
        {coreNodes.map((n) => (
          <DraggableNode key={n.type} type={n.type} label={n.label} icon={n.icon} />
        ))}

        {showMore && extraNodes.map((n) => (
          <DraggableNode key={n.type} type={n.type} label={n.label} icon={n.icon} />
        ))}

        <button
          onClick={() => setShowMore((v) => !v)}
          className="flex h-16 w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border border-dashed border-[rgba(109,110,238,0.38)] bg-transparent px-3 text-[var(--color-accent)] transition hover:border-[var(--color-accent)] hover:bg-[rgba(109,110,238,0.06)] md:w-24 md:min-w-24"
        >
          {showMore ? <LuChevronUp size={14} /> : <LuChevronDown size={14} />}
          <span className="font-title text-sm leading-none tracking-[-0.03em]">
            {showMore ? 'Less' : 'More'}
          </span>
        </button>
      </div>
    </section>
  );
};
