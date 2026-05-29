import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { LuChevronDown } from "react-icons/lu";

export const NodeSelect = ({ value, onChange, children }) => {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 0 });
  const triggerRef = useRef(null);

  // Collect options from <option> children
  const options = [].concat(children).filter(Boolean).map((child) => ({
    value: child.props?.value ?? child.props?.children,
    label: child.props?.children,
  }));

  const selected = options.find((o) => o.value === value) ?? options[0];

  const handleOpen = () => {
    if (triggerRef.current) {
      const r = triggerRef.current.getBoundingClientRect();
      setCoords({ top: r.bottom + window.scrollY + 6, left: r.left + window.scrollX, width: r.width });
    }
    setOpen((v) => !v);
  };

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (!triggerRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const pick = (opt) => {
    onChange?.({ target: { value: opt.value } });
    setOpen(false);
  };

  return (
    <div className="relative w-full select-none">
      {/* Trigger */}
      <button
        ref={triggerRef}
        type="button"
        onClick={handleOpen}
        className="flex w-full items-center justify-between rounded-xl border border-[rgba(109,110,238,0.3)] bg-white/85 px-3 py-2 text-sm font-medium text-(--color-ink) shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition hover:border-[rgba(109,110,238,0.55)] focus:outline-none focus:ring-4 focus:ring-[rgba(109,110,238,0.14)]"
      >
        <span>{selected?.label}</span>
        <LuChevronDown
          size={13}
          className={`ml-2 shrink-0 text-(--color-brown) transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      
      {open && createPortal(
        <div
          style={{ position: "absolute", top: coords.top, left: coords.left, width: coords.width, zIndex: 9999 }}
          className="overflow-hidden rounded-xl border border-[rgba(109,110,238,0.22)] bg-white shadow-[0_16px_40px_rgba(15,19,26,0.14)]"
        >
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onMouseDown={(e) => { e.preventDefault(); pick(opt); }}
              className={`flex w-full items-center px-3 py-2 text-left text-sm transition hover:bg-[rgba(109,110,238,0.07)] ${
                opt.value === selected?.value ? "font-semibold text-(--color-accent)" : "text-(--color-ink)"
              }`}
            >
              {opt.value === selected?.value && (
                <span className="mr-2 h-1.5 w-1.5 rounded-full bg-(--color-accent)" />
              )}
              {opt.label}
            </button>
          ))}
        </div>,
        document.body
      )}
    </div>
  );
};
