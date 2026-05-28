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
                border-[#374151]
                bg-[#1F2937]
                px-3
                py-3
                text-sm
                text-white
                outline-none
                "
        />
        </FormField>
    </BaseNode>
  );
};