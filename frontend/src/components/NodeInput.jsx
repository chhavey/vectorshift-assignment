export const NodeInput = (props) => {
  return (
    <input
      {...props}
      className="
        rounded-xl
        border
        border-[rgba(109,110,238,0.3)]
        bg-white/80
        px-3
        py-2
        text-sm
        text-(--color-ink)
        outline-none
        transition
        placeholder:text-[rgba(15,19,26,0.38)]
        focus:border-(--color-accent)
        focus:bg-white
        focus:ring-4
        focus:ring-[rgba(109,110,238,0.14)]
      "
    />
  );
};