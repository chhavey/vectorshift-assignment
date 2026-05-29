import { useState, useMemo } from "react";
import { Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";
import { FormField } from "../components/FormField";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");

  const variables = useMemo(() => {
    const matches = currText.match(/{{\s*([a-zA-Z_$][\w$]*)\s*}}/g) || [];
    return [...new Set(matches.map((m) => m.replace(/[{}]/g, "").trim()))];
  }, [currText]);

  const longestLine = Math.max(...currText.split("\n").map((l) => l.length));
  const nodeWidth = Math.max(280, longestLine * 8 + 80);
  const textRows = Math.max(3, currText.split("\n").length);
  const nodeHeight = Math.max(200, textRows * 22 + variables.length * 40 + 160);

  const handles = [
    ...variables.map((variable, i) => ({
      type: "target",
      position: Position.Left,
      id: `${id}-${variable}`,
      top: `${((i + 1) / (variables.length + 1)) * 100}%`,
    })),
    {
      type: "source",
      position: Position.Right,
      id: `${id}-output`,
      top: "50%",
    },
  ];

  return (
    <BaseNode title="Text" handles={handles} width={nodeWidth} height={nodeHeight}>
      <FormField label="Text Content">
        <textarea
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          rows={textRows}
          className="w-full resize-none rounded-xl border border-[rgba(109,110,238,0.3)] bg-white/80 px-3 py-3 text-sm text-(--color-ink) outline-none transition focus:border-(--color-accent) focus:bg-white focus:ring-4 focus:ring-[rgba(109,110,238,0.14)]"
        />
      </FormField>

      {variables.length > 0 && (
        <FormField label="Variables">
          <div className="flex flex-col gap-1.5">
            {variables.map((v) => (
              <div key={v} className="flex items-center gap-2 rounded-lg border border-[rgba(109,110,238,0.22)] bg-[rgba(109,110,238,0.07)] px-2.5 py-1">
                <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
                <span className="font-mono text-xs text-[var(--color-accent)]">{`{{${v}}}`}</span>
              </div>
            ))}
          </div>
        </FormField>
      )}
    </BaseNode>
  );
};
