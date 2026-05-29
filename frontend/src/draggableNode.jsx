export const DraggableNode = ({ type, label, icon: Icon }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        className={`${type} group flex h-16 w-full cursor-grab flex-col items-center justify-center gap-1 rounded-2xl border border-[rgba(109,110,238,0.38)] bg-white/80 px-3 text-(--color-ink) shadow-[0_10px_26px_rgba(15,19,26,0.07)] transition hover:-translate-y-0.5 hover:border-(--color-accent) hover:bg-[rgba(109,110,238,0.08)] hover:shadow-[0_16px_34px_rgba(109,110,238,0.16)] active:cursor-grabbing md:w-24 md:min-w-24`}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        draggable
        title={`Drag "${label}" onto the canvas`}
      >
          {Icon && (
            <span className="text-(--color-accent)">
              <Icon size={17} />
            </span>
          )}
          <span className="font-title text-base leading-none tracking-[-0.04em]">
            {label}
          </span>
      </div>
    );
  };
  