import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";
import { FormField } from "../components/FormField";
import { NodeInput } from "../components/NodeInput";

export const JSONParserNode = ({ id }) => {
  const [path, setPath] = useState("data.items[0]");

  const handles = [
    { type: "target", position: Position.Left,  id: `${id}-json`,   top: "50%" },
    { type: "source", position: Position.Right, id: `${id}-value`,  top: "50%" },
  ];

  return (
    <BaseNode title="JSON Parser" handles={handles} width={270}>
      <FormField label="JSON Path">
        <NodeInput
          value={path}
          onChange={(e) => setPath(e.target.value)}
          placeholder="e.g. data.items[0].name"
        />
      </FormField>
      <div className="rounded-lg border border-[rgba(109,110,238,0.2)] bg-[rgba(109,110,238,0.06)] px-3 py-2 font-mono text-xs text-[rgba(15,19,26,0.55)]">
        {"{ "}
        <span className="text-(--color-accent)">{path || "…"}</span>
        {" }"}
      </div>
    </BaseNode>
  );
};
