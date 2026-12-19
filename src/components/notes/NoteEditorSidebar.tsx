import React from 'react';
import { ArrowRight, Code2, Lock, X } from 'lucide-react';
import { CodeStudio } from '../editor/CodeStudio';

interface NoteEditorSidebarProps {
    onClose: () => void;
    isAuthenticated?: boolean;
}

const LockedOverlay: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
    <div className="absolute inset-0 z-[60] flex flex-col items-center justify-center overflow-hidden bg-white/85 p-8 text-center backdrop-blur-md dark:bg-neutral-950/85">
        <div className="relative z-10 flex max-w-sm flex-col items-center">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-600 shadow-lg shadow-orange-950/10">
                <Lock className="h-5 w-5 text-white" />
            </div>
            <h3 className="mb-2 text-xl font-black tracking-tight text-neutral-950 dark:text-white">{title}</h3>
            <p className="mb-6 text-sm font-medium leading-relaxed text-neutral-500 dark:text-neutral-400">{subtitle}</p>
            <button
                onClick={() => window.location.href = `/login?next=${window.location.pathname}`}
                className="group flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-black text-white transition hover:bg-orange-700 active:scale-95"
            >
                <span>Sign in</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
        </div>
    </div>
);

/** The code lab that opens beside the canvas. */
export const NoteEditorSidebar: React.FC<NoteEditorSidebarProps> = ({
    onClose,
    isAuthenticated = false,
}) => (
    <aside className="z-40 flex h-full w-full flex-col bg-[#f7f6f3] dark:bg-neutral-950" aria-label="Code lab">
        <div className="flex h-12 shrink-0 items-center gap-1.5 border-b border-stone-200 bg-white px-2 dark:border-neutral-800 dark:bg-neutral-950">
            <div className="flex min-w-0 flex-1 items-center gap-2 px-1">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-600 text-white">
                    <Code2 className="h-3.5 w-3.5" />
                </span>
                <span className="truncate text-xs font-black text-stone-900 dark:text-white">Code lab</span>
            </div>
            <button
                onClick={onClose}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-stone-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                title="Close code lab"
                aria-label="Close code lab"
            >
                <X className="h-3.5 w-3.5" />
            </button>
        </div>

        <div className="relative min-h-0 flex-1 overflow-hidden">
            <CodeStudio code="" language="python" hideHeader={true} />
            {!isAuthenticated && (
                <LockedOverlay title="Sign in to run code" subtitle="Keep runnable experiments beside the paper and visual model you are studying." />
            )}
        </div>
    </aside>
);
