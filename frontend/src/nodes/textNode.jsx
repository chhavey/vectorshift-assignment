import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";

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
      <label className="flex flex-col gap-2">
        <span className="text-xs text-gray-400">
          Text Content
        </span>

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
      </label>
    </BaseNode>
  );
};