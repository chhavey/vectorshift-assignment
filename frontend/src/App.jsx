import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div className="flex h-screen overflow-hidden bg-(--color-cream) px-4 py-3 text-(--color-ink) sm:px-5 md:px-7 md:py-4">
      <div className="mx-auto flex h-full w-full max-w-384 flex-col gap-3">
        <header className="flex shrink-0 flex-col-reverse items-center justify-center gap-3 text-center md:flex-row md:items-start md:justify-between md:gap-6 md:text-left">
          <div className="max-w-2xl">
            <p className="mb-1 hidden text-[11px] font-semibold uppercase tracking-[0.3em] text-(--color-brown) md:block">
              Pipeline Builder
            </p>
            <h1 className="hidden font-title text-3xl leading-none tracking-[-0.06em] text-(--color-ink) md:block md:text-5xl">
              Pipeline Studio.
            </h1>
            <p className="mx-auto mt-2 hidden max-w-xl text-base leading-6 text-[rgba(15,19,26,0.78)] md:block md:mx-0">
              A refined drag-and-drop canvas for composing nodes with clarity and restraint.
            </p>
          </div>

          <div className="shrink-0 text-center md:text-right">
            <a href="/" className="nav-logo">
              Vector<em>Shift</em>
            </a>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-(--color-brown)">
              Frontend Assessment
            </p>
          </div>
        </header>

        <main className="flex min-h-0 flex-1 flex-col gap-3">
          <div className="flex shrink-0 flex-col items-stretch gap-3 md:flex-row">
            <PipelineToolbar />
            <SubmitButton />
          </div>
          <PipelineUI />
        </main>
      </div>
    </div>
  );
}

export default App;