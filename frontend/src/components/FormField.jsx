export const FormField = ({
  label,
  children,
}) => {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-brown)]">
        {label}
      </span>

      {children}
    </label>
  );
};