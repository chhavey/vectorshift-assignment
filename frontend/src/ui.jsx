import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { APICallNode } from './nodes/apiCallNode';
import { JSONParserNode } from './nodes/jsonParserNode';
import { RateLimiterNode } from './nodes/rateLimiterNode';
import { KnowledgeNode } from './nodes/knowledgeNode';
import { MediaNode } from './nodes/mediaNode';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  apiCall: APICallNode,
  jsonParser: JSONParserNode,
  rateLimiter: RateLimiterNode,
  knowledge: KnowledgeNode,
  media: MediaNode,
};

export const PipelineUI = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const [zoomPercent, setZoomPercent] = useState(100);
    const {
        nodes,
        edges,
        getNodeID,
        addNode,
        onNodesChange,
        onEdgesChange,
        onConnect
        } = useStore();

    const getInitNodeData = (nodeID, type) => {
      let nodeData = { id: nodeID, nodeType: `${type}` };
      return nodeData;
    }

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
              return;
            }
      
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: getInitNodeData(nodeID, type),
            };
      
            addNode(newNode);
          }
        },
        [reactFlowInstance, getNodeID, addNode]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
       <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-4xl border border-[rgba(89,71,37,0.16)] bg-[rgba(246,248,247,0.72)] p-3 shadow-[0_28px_80px_rgba(15,19,26,0.1)]">
        <div className="mb-3 flex shrink-0 items-center justify-between px-2">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-(--color-brown)">
              Workspace
            </p>
          </div>
          <div className="rounded-full border border-[rgba(109,110,238,0.24)] bg-[rgba(109,110,238,0.08)] px-3 py-1 text-xs font-semibold text-(--color-brown)">
            Drag. Connect. Run.
          </div>
        </div>
        <div
          ref={reactFlowWrapper}
          className="
            min-h-0
            flex-1
            relative
            w-full
            overflow-hidden
            rounded-3xl
            border
            border-[rgba(109,110,238,0.28)]
            bg-[linear-gradient(145deg,#F9F5ED_0%,#F6F8F7_100%)]
          "
        >
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={(instance) => {
                  setReactFlowInstance(instance);
                  setZoomPercent(Math.round(instance.getZoom() * 100));
                }}
                onMove={(_, viewport) => setZoomPercent(Math.round(viewport.zoom * 100))}
                nodeTypes={nodeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                connectionLineType='smoothstep'
            >
                <Background
                  color="#594724"
                  gap={20}
                  size={1}
                />
                <Controls position="bottom-right" />
                <MiniMap
                  position="bottom-left"
                  nodeColor={() => '#6D6EEE'}
                  maskColor="rgba(249, 245, 237, 0.62)"
                />
            </ReactFlow>

            {/* Empty-state guide — shown only when canvas has no nodes */}
            {nodes.length === 0 && (
              <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-6 select-none">
                {/* Ghost pipeline sketch */}
                <svg width="320" height="96" viewBox="0 0 320 96" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-40">
                  {/* Node boxes */}
                  <rect x="4" y="28" width="72" height="40" rx="10" stroke="#6D6EEE" strokeWidth="1.5" strokeDasharray="5 3" fill="rgba(109,110,238,0.04)" />
                  <rect x="124" y="28" width="72" height="40" rx="10" stroke="#6D6EEE" strokeWidth="1.5" strokeDasharray="5 3" fill="rgba(109,110,238,0.04)" />
                  <rect x="244" y="28" width="72" height="40" rx="10" stroke="#6D6EEE" strokeWidth="1.5" strokeDasharray="5 3" fill="rgba(109,110,238,0.04)" />
                  {/* Connector lines */}
                  <path d="M76 48 C100 48, 100 48, 124 48" stroke="#594724" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5" />
                  <path d="M196 48 C220 48, 220 48, 244 48" stroke="#594724" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5" />
                  {/* Handle dots */}
                  <circle cx="76" cy="48" r="3.5" fill="#6D6EEE" opacity="0.6" />
                  <circle cx="124" cy="48" r="3.5" fill="#6D6EEE" opacity="0.6" />
                  <circle cx="196" cy="48" r="3.5" fill="#6D6EEE" opacity="0.6" />
                  <circle cx="244" cy="48" r="3.5" fill="#6D6EEE" opacity="0.6" />
                  {/* Node labels */}
                  <text x="40" y="52" textAnchor="middle" fontSize="10" fill="#594725" fontFamily="Georgia, serif" opacity="0.7">Input</text>
                  <text x="160" y="52" textAnchor="middle" fontSize="10" fill="#594725" fontFamily="Georgia, serif" opacity="0.7">LLM</text>
                  <text x="280" y="52" textAnchor="middle" fontSize="10" fill="#594725" fontFamily="Georgia, serif" opacity="0.7">Output</text>
                </svg>

                <div className="flex flex-col items-center gap-2 text-center">
                  <p className="font-title text-2xl tracking-[-0.04em] text-[rgba(15,19,26,0.28)]">
                    Your pipeline starts here
                  </p>
                  <p className="flex items-center gap-2 text-sm text-[rgba(15,19,26,0.38)]">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg border border-[rgba(109,110,238,0.3)] bg-white/70 text-xs">⠿</span>
                    Drag a block from the panel above onto this canvas
                  </p>
                </div>
              </div>
            )}

            {/* Zoom badge — top right */}
            <div className="pointer-events-none absolute right-4 top-4 z-20 rounded-full border border-[rgba(109,110,238,0.3)] bg-[rgba(246,248,247,0.96)] px-3.5 py-1.5 text-xs font-semibold tabular-nums text-(--color-brown) shadow-[0_4px_16px_rgba(15,19,26,0.1)]">
              {zoomPercent}%
            </div>
        </div>
        </section>
    )
}