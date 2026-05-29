// submit.js

export const SubmitButton = () => {

    return (
        <div className="flex shrink-0 flex-col items-center justify-center gap-1.5">
            <button
                type="submit"
                className="group flex items-center gap-2 rounded-2xl bg-(--color-accent) px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_12px_26px_rgba(109,110,238,0.24)] transition hover:-translate-y-0.5 hover:bg-[#5f60df] focus:outline-none focus:ring-4 focus:ring-[rgba(109,110,238,0.22)]"
            >
                <svg width="10" height="11" viewBox="0 0 10 11" fill="none" className="transition group-hover:translate-x-0.5">
                  <path d="M1 1.5L9 5.5L1 9.5V1.5Z" fill="white" />
                </svg>
                Run Pipeline
            </button>
            <p className="text-[10px] font-medium text-[rgba(15,19,26,0.42)]">⌘ + Enter</p>
        </div>
    );
}