import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";
import { FormField } from "../components/FormField";
import { NodeInput } from "../components/NodeInput";
import { NodeSelect } from "../components/NodeSelect";

export const RateLimiterNode = ({ id }) => {
  const [maxReqs, setMaxReqs] = useState("10");
  const [per, setPer] = useState("minute");

  const handles = [
    { type: "target", position: Position.Left,  id: `${id}-input`,  top: "50%" },
    { type: "source", position: Position.Right, id: `${id}-output`, top: "50%" },
  ];

  return (
    <BaseNode title="Rate Limiter" handles={handles} width={260}>
      <FormField label="Max Requests">
        <NodeInput
          type="number"
          value={maxReqs}
          onChange={(e) => setMaxReqs(e.target.value)}
          min="1"
        />
      </FormField>
      <FormField label="Per">
        <NodeSelect value={per} onChange={(e) => setPer(e.target.value)}>
          <option value="second">Second</option>
          <option value="minute">Minute</option>
          <option value="hour">Hour</option>
          <option value="day">Day</option>
        </NodeSelect>
      </FormField>
      <p className="text-center text-[11px] font-semibold text-[rgba(15,19,26,0.45)]">
        {maxReqs} req / {per}
      </p>
    </BaseNode>
  );
};
