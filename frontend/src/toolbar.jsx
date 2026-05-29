import { DraggableNode } from './draggableNode';
import { LuLogIn, LuSparkles, LuSend, LuScrollText } from 'react-icons/lu';

export const PipelineToolbar = () => {
    return (
        <section className="flex flex-1 flex-col gap-3 rounded-3xl border border-[rgba(89,71,37,0.14)] bg-(--color-panel) p-3 text-center shadow-[0_18px_50px_rgba(15,19,26,0.08)] md:flex-row md:items-center md:gap-4 md:text-left">
            <div className="md:min-w-56">
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-(--color-brown)">
                    Building blocks
                </p>
                <h2 className="font-title text-2xl leading-none tracking-tighter text-(--color-ink)">
                    Drag to compose
                </h2>
            </div>

            <div className="h-px w-full bg-[rgba(89,71,37,0.14)] md:h-12 md:w-px" />

            <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3 md:flex md:flex-wrap">
                <DraggableNode type='customInput'  label='Input'  icon={LuLogIn} />
                <DraggableNode type='llm'          label='LLM'    icon={LuSparkles} />
                <DraggableNode type='customOutput' label='Output' icon={LuSend} />
                <DraggableNode type='text'         label='Text'   icon={LuScrollText} />
            </div>
        </section>
    );
};