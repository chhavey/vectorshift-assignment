import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace("customInput-", "input_")
  );

  const [inputType, setInputType] = useState(
    data?.inputType || "Text"
  );

  const handles = [
    {
      type: "source",
      position: Position.Right,
      id: `${id}-value`,
      top: "50%",
    },
  ];

  return (
    <BaseNode title="Input" handles={handles}>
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
          value={inputType}
          onChange={(e) => setInputType(e.target.value)}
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
          <option value="File">File</option>
        </select>
      </label>
    </BaseNode>
  );
};