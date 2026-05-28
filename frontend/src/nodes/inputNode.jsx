import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";
import { FormField } from "../components/FormField";
import { NodeInput } from "../components/NodeInput";
import { NodeSelect } from "../components/NodeSelect";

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
            <FormField label="Name">
                <NodeInput
                    value={currName}
                    onChange={(e) => setCurrName(e.target.value)}
                />
            </FormField>

            <FormField label="Type">
                <NodeSelect
                    value={inputType}
                    onChange={(e) => setInputType(e.target.value)}
                >
                    <option value="Text">Text</option>
                    <option value="File">File</option>
                </NodeSelect>
            </FormField>
        </BaseNode>
    );
};