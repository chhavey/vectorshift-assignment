import { Handle, Position } from "reactflow";

export const BaseNode = ({
  title,
  children,
  handles = [],
  width = 260,
  height = "auto",
}) => {
  return (
    <div
      className="
        relative
        rounded-2xl
        border
        border-[#2B384F]
        bg-[#111827]
        shadow-lg
        min-h-30
        text-white
        overflow-hidden
      "
      style={{
        width,
        height,
      }}
    >
      {/* Handles */}
      {handles.map((handle, index) => (
        <Handle
          key={index}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={{
            top: handle.top,
            background: "#8B5CF6",
            width: 10,
            height: 10,
            border: "2px solid #fff",
          }}
        />
      ))}

      {/* Header */}
      <div className="border-b border-[#1F2937] px-4 py-3">
        <h3 className="text-sm font-semibold tracking-wide text-[#E5E7EB]">
          {title}
        </h3>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 p-4 text-sm">
        {children}
      </div>
    </div>
  );
};