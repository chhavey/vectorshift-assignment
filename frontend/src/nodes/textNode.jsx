import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";
import { FormField } from "../components/FormField";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(
    data?.text || "{{input}}"
  );

  const handles = [
    {
      type: "source",
      position: Position.Right,
      id: `${id}-output`,
      top: "50%",
    },
  ];

  return (
    <BaseNode
      title="Text"
      handles={handles}
      width={320}
    >
        <FormField label="Text Content">
            <textarea
                value={currText}
                onChange={(e) => setCurrText(e.target.value)}
                rows={4}
                className="
                min-h-25
                resize-none
                rounded-xl
                border
                border-[rgba(109,110,238,0.3)]
                bg-white/80
                px-3
                py-3
                text-sm
                text-(--color-ink)
                outline-none
                transition
                focus:border-(--color-accent)
                focus:bg-white
                focus:ring-4
                focus:ring-[rgba(109,110,238,0.14)]
                "
        />
        </FormField>
    </BaseNode>
  );
};