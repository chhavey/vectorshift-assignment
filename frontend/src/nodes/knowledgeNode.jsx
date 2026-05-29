import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";
import { FormField } from "../components/FormField";
import { NodeInput } from "../components/NodeInput";
import { NodeSelect } from "../components/NodeSelect";

export const KnowledgeNode = ({ id }) => {
  const [source, setSource] = useState("My Knowledge Base");
  const [topK, setTopK] = useState("5");
  const [strategy, setStrategy] = useState("Semantic");

  const handles = [
    { type: "target", position: Position.Left,  id: `${id}-query`,   top: "50%" },
    { type: "source", position: Position.Right, id: `${id}-context`, top: "50%" },
  ];

  return (
    <BaseNode title="Knowledge" handles={handles} width={280}>
      <FormField label="Source">
        <NodeInput value={source} onChange={(e) => setSource(e.target.value)} />
      </FormField>
      <FormField label="Retrieval">
        <NodeSelect value={strategy} onChange={(e) => setStrategy(e.target.value)}>
          <option>Semantic</option>
          <option>Keyword</option>
          <option>Hybrid</option>
        </NodeSelect>
      </FormField>
      <FormField label="Top K">
        <NodeInput type="number" value={topK} onChange={(e) => setTopK(e.target.value)} min="1" max="20" />
      </FormField>
    </BaseNode>
  );
};
