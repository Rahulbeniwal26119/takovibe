// Excalidraw shape libraries shown in the notes library panel, in the order
// they appear there. Each file is a community library from
// libraries.excalidraw.com and loads as its own chunk, only when a note opens.
//
// Files come in both library formats: v1 keeps `library` (an array of element
// arrays) and v2 keeps `libraryItems`. Excalidraw restores either kind, so the
// items are passed through as they are.
type ExcalidrawLibraryFile = { library?: unknown[]; libraryItems?: unknown[] };

const LIBRARIES: Array<() => Promise<{ default: ExcalidrawLibraryFile }>> = [
    () => import('./system-design.json'),
    () => import('./systems-design-components.json'),
    () => import('./basic-system-design.json'),
    () => import('./system-design-template.json'),
    () => import('./software-architecture.json'),
    () => import('./system-design-icons.json'),
    () => import('./architecture-diagram-components.json'),
    () => import('./data-sources.json'),
    () => import('./cloud-design-patterns.json'),
    () => import('./c4-architecture.json'),
    () => import('./uml-er-diagrams.json'),
    () => import('./drwnio.json'),
];

let pending: Promise<any[]> | null = null;

/** Every library's items, loaded once per page; a library that fails to load is skipped. */
export function loadNoteLibraryItems(): Promise<any[]> {
    pending ??= Promise.all(
        LIBRARIES.map((load) =>
            load()
                .then(({ default: file }) => file.libraryItems ?? file.library ?? [])
                .catch((error) => {
                    console.warn('Could not load an Excalidraw library.', error);
                    return [];
                }),
        ),
    ).then((libraries) => libraries.flat());
    return pending;
}
