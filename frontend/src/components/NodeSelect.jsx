export const NodeSelect = ({
  children,
  ...props
}) => {
  return (
    <select
      {...props}
      className="
        rounded-xl
        border
        border-[#374151]
        bg-[#1F2937]
        px-3
        py-2
        text-sm
        text-white
        outline-none
      "
    >
      {children}
    </select>
  );
};