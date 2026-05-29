import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";
import { FormField } from "../components/FormField";
import { NodeInput } from "../components/NodeInput";
import { NodeSelect } from "../components/NodeSelect";

export const APICallNode = ({ id }) => {
  const [url, setUrl] = useState("https://api.example.com");
  const [method, setMethod] = useState("GET");
  const [authType, setAuthType] = useState("None");

  const handles = [
    { type: "target", position: Position.Left,  id: `${id}-body`,     top: "40%" },
    { type: "target", position: Position.Left,  id: `${id}-headers`,  top: "70%" },
    { type: "source", position: Position.Right, id: `${id}-response`, top: "50%" },
  ];

  return (
    <BaseNode title="API Call" handles={handles} width={300}>
      <FormField label="URL">
        <NodeInput value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…" />
      </FormField>
      <FormField label="Method">
        <NodeSelect value={method} onChange={(e) => setMethod(e.target.value)}>
          <option>GET</option>
          <option>POST</option>
          <option>PUT</option>
          <option>PATCH</option>
          <option>DELETE</option>
        </NodeSelect>
      </FormField>
      <FormField label="Auth">
        <NodeSelect value={authType} onChange={(e) => setAuthType(e.target.value)}>
          <option>None</option>
          <option>Bearer Token</option>
          <option>API Key</option>
          <option>Basic</option>
        </NodeSelect>
      </FormField>
    </BaseNode>
  );
};
