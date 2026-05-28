export const FormField = ({
  label,
  children,
}) => {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-xs font-medium text-gray-400">
        {label}
      </span>

      {children}
    </label>
  );
};