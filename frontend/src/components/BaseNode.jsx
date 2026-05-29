import { Handle } from "reactflow";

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
        rounded-[22px]
        border
        border-(--color-accent)
        bg-(--color-panel)
        shadow-[0_20px_45px_rgba(15,19,26,0.12)]
        min-h-30
        text-(--color-ink)
        overflow-hidden
      "
      style={{
        width,
        height,
      }}
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,rgba(109,110,238,0.25),var(--color-accent),rgba(109,110,238,0.25))]" />

      {/* Handles here */}
      {handles.map((handle, index) => (
        <Handle
          key={index}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={{
            top: handle.top,
            background: "#6D6EEE",
            width: 10,
            height: 10,
            border: "2px solid #F9F5ED",
          }}
        />
      ))}

      {/* Node Header */}
      <div className="border-b border-[rgba(89,71,37,0.12)] bg-white/45 px-4 py-3">
        <h3 className="font-title text-xl font-semibold leading-none tracking-[-0.04em] text-(--color-ink)">
          {title}
        </h3>
      </div>

      {/* Node Content */}
      <div className="flex flex-col gap-3 p-4 text-sm">
        {children}
      </div>
    </div>
  );
};