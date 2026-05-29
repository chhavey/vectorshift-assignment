import { useState, useRef } from "react";
import { Position } from "reactflow";
import { LuUpload, LuFileText, LuX } from "react-icons/lu";
import { BaseNode } from "../components/BaseNode";
import { FormField } from "../components/FormField";
import { NodeSelect } from "../components/NodeSelect";

export const KnowledgeNode = ({ id }) => {
  const [strategy, setStrategy] = useState("Semantic");
  const [topK, setTopK] = useState("5");
  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);

  const handles = [
    { type: "target", position: Position.Left,  id: `${id}-query`,   top: "50%" },
    { type: "source", position: Position.Right, id: `${id}-context`, top: "50%" },
  ];

  const addFiles = (incoming) => {
    const valid = Array.from(incoming).filter((f) =>
      ["application/pdf", "application/msword",
       "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
       "text/plain"].includes(f.type)
    );
    setFiles((prev) => {
      const names = new Set(prev.map((f) => f.name));
      return [...prev, ...valid.filter((f) => !names.has(f.name))];
    });
  };

  const removeFile = (name) => setFiles((prev) => prev.filter((f) => f.name !== name));

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const nodeHeight = Math.max(300, 240 + files.length * 32);

  return (
    <BaseNode title="Knowledge" handles={handles} width={300} height={nodeHeight}>
      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed px-4 py-5 transition
          ${dragging
            ? "border-(--color-accent) bg-[rgba(109,110,238,0.1)]"
            : "border-[rgba(109,110,238,0.35)] bg-[rgba(109,110,238,0.04)] hover:bg-[rgba(109,110,238,0.08)]"}`}
      >
        <LuUpload size={18} className="text-(--color-accent)" />
        <p className="text-center text-xs text-[rgba(15,19,26,0.5)]">
          Drop PDF or DOC files here<br />
          <span className="text-(--color-accent)">or click to browse</span>
        </p>
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.doc,.docx,.txt"
          multiple
          className="hidden"
          onChange={(e) => addFiles(e.target.files)}
        />
      </div>

      {/* File list */}
      {files.length > 0 && (
        <div className="flex flex-col gap-1.5">
          {files.map((f) => (
            <div key={f.name} className="flex items-center gap-2 rounded-lg border border-[rgba(109,110,238,0.18)] bg-white/70 px-2.5 py-1.5">
              <LuFileText size={13} className="shrink-0 text-(--color-accent)" />
              <span className="flex-1 truncate text-xs text-[rgba(15,19,26,0.7)]">{f.name}</span>
              <button onClick={() => removeFile(f.name)} className="shrink-0 text-[rgba(15,19,26,0.35)] hover:text-[rgba(15,19,26,0.7)]">
                <LuX size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-2">
        <div className="flex-1">
          <FormField label="Retrieval">
            <NodeSelect value={strategy} onChange={(e) => setStrategy(e.target.value)}>
              <option>Semantic</option>
              <option>Keyword</option>
              <option>Hybrid</option>
            </NodeSelect>
          </FormField>
        </div>
        <div className="w-20">
          <FormField label="Top K">
            <input
              type="number"
              value={topK}
              onChange={(e) => setTopK(e.target.value)}
              min="1" max="20"
              className="w-full rounded-xl border border-[rgba(109,110,238,0.3)] bg-white/80 px-3 py-2 text-sm text-(--color-ink) outline-none transition focus:border-(--color-accent) focus:ring-4 focus:ring-[rgba(109,110,238,0.14)]"
            />
          </FormField>
        </div>
      </div>
    </BaseNode>
  );
};
