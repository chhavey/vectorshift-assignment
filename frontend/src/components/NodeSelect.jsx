export const NodeSelect = ({
  children,
  ...props
}) => {
  return (
    <div className="relative">
      <select
        {...props}
        className="
          w-full
          appearance-none
          rounded-xl
          border
          border-[rgba(109,110,238,0.3)]
          bg-white/85
          px-3
          py-2
          pr-10
          text-sm
          font-medium
          text-(--color-ink)
          shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_18px_rgba(15,19,26,0.04)]
          outline-none
          transition
          hover:border-[rgba(109,110,238,0.5)]
          focus:border-(--color-accent)
          focus:bg-white
          focus:ring-4
          focus:ring-[rgba(109,110,238,0.14)]
        "
      >
        {children}
      </select>
      <span className="pointer-events-none absolute right-3 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-b-2 border-r-2 border-(--color-brown)" />
    </div>
  );
};