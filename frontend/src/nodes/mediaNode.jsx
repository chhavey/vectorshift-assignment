import { useState } from "react";
import { Position } from "reactflow";
import { LuImage, LuVideo, LuMusic, LuFileText } from "react-icons/lu";
import { BaseNode } from "../components/BaseNode";
import { FormField } from "../components/FormField";
import { NodeSelect } from "../components/NodeSelect";

const mediaIcons = { Image: LuImage, Video: LuVideo, Audio: LuMusic, Document: LuFileText };

export const MediaNode = ({ id }) => {
  const [mediaType, setMediaType] = useState("Image");
  const Icon = mediaIcons[mediaType];

  const handles = [
    { type: "source", position: Position.Right, id: `${id}-media`, top: "50%" },
  ];

  return (
    <BaseNode title="Media" handles={handles} width={240}>
      <FormField label="Type">
        <NodeSelect value={mediaType} onChange={(e) => setMediaType(e.target.value)}>
          <option>Image</option>
          <option>Video</option>
          <option>Audio</option>
          <option>Document</option>
        </NodeSelect>
      </FormField>
      <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-[rgba(109,110,238,0.35)] bg-[rgba(109,110,238,0.04)] py-4">
        <Icon size={24} className="text-(--color-accent)" />
        <p className="text-xs text-[rgba(15,19,26,0.45)]">Drop {mediaType.toLowerCase()} here</p>
      </div>
    </BaseNode>
  );
};
