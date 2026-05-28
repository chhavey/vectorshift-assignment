import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";
import { FormField } from "../components/FormField";
import { NodeInput } from "../components/NodeInput";
import { NodeSelect } from "../components/NodeSelect";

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
            <FormField label="Name">
                <NodeInput
                    value={currName}
                    onChange={(e) => setCurrName(e.target.value)}
                />
            </FormField>

            <FormField label="Type">
                <NodeSelect
                    value={outputType}
                    onChange={(e) => setOutputType(e.target.value)}
                >
                    <option value="Text">Text</option>
                    <option value="Image">Image</option>
                </NodeSelect>
            </FormField>
        </BaseNode>
    );
};