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
        <p className="text-sm font-medium text-[rgba(15,19,26,0.72)]">
          AI Language Model
        </p>

        <div
          className="
            rounded-xl
            border
            border-[rgba(109,110,238,0.22)]
            bg-[rgba(109,110,238,0.08)]
            px-3
            py-3
            text-xs
            leading-5
            text-[rgba(15,19,26,0.64)]
          "
        >
          Processes prompts and generates responses.
        </div>
      </div>
    </BaseNode>
  );
};