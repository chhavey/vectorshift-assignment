import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_")
  );

  const [outputType, setOutputType] = useState(
    data?.outputType || "Text"
  );

  const handles = [
    {
      type: "target",
      position: Position.Left,
      id: `${id}-value`,
      top: "50%",
    },
  ];

  return (
    <BaseNode title="Output" handles={handles}>
      <label className="flex flex-col gap-1">
        <span className="text-xs text-gray-400">Name</span>

        <input
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
          className="
            rounded-lg
            border
            border-[#374151]
            bg-[#1F2937]
            px-3
            py-2
            text-sm
            outline-none
          "
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-xs text-gray-400">Type</span>

        <select
          value={outputType}
          onChange={(e) => setOutputType(e.target.value)}
          className="
            rounded-lg
            border
            border-[#374151]
            bg-[#1F2937]
            px-3
            py-2
            text-sm
            outline-none
          "
        >
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </label>
    </BaseNode>
  );
};