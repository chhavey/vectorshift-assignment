import { Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";

export const LLMNode = ({ id }) => {
  const handles = [
    {
      type: "target",
      position: Position.Left,
      id: `${id}-system`,
      top: "33%",
    },
    {
      type: "target",
      position: Position.Left,
      id: `${id}-prompt`,
      top: "66%",
    },
    {
      type: "source",
      position: Position.Right,
      id: `${id}-response`,
      top: "50%",
    },
  ];

  return (
    <BaseNode title="LLM" handles={handles}>
      <div className="space-y-2">
        <p className="text-sm text-gray-300">
          AI Language Model
        </p>

        <div
          className="
            rounded-xl
            border
            border-[#374151]
            bg-[#1F2937]
            px-3
            py-3
            text-xs
            text-gray-400
          "
        >
          Processes prompts and generates responses.
        </div>
      </div>
    </BaseNode>
  );
};