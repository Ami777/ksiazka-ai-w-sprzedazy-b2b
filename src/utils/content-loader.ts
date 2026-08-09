import {ReactNode} from "react";

export interface Section {
    index: number;
    content: ReactNode;
}

const filesPerLang = {
    'pl-PL': import.meta.glob<{ default: Section }>("../content/pl-PL/*.tsx"),
    'en-US': import.meta.glob<{ default: Section }>("../content/en-US/*.tsx"),
    'ja-JP': import.meta.glob<{ default: Section }>("../content/ja-JP/*.tsx"),
    // @TODO: Add new languages here!!
    /**
     * It is impossible to use string templates here
     */
};

export async function loadSections(lang: string): Promise<{
    sections: Section[];
    texts: Record<string, string>;
    spine?: Section;
    backCover?: Section;
}> {
    const modules = (filesPerLang as unknown as Record<string, Record<string, () => Promise<{
        default: ReactNode
    }>>>)[lang] as Record<string, () => Promise<{ default: ReactNode }>>;

    let texts: Record<string, string> = {};
    let backCover: Section | null = null;
    let spine: Section | null = null;

    const entries = await Promise.all(
        Object.entries(modules).map(async ([path, resolver]) => {
            const mod = await resolver();

            if (path.split('/').pop() === "texts.tsx") {
                texts = mod.default as unknown as Record<string, string>;
                return null;
            }

            if (path.split('/').pop() === "Spine.tsx") {
                spine = {
                    content: mod.default,
                    index: 0,
                };
                return null;
            }

            if (path.split('/').pop() === "BackCover.tsx") {
                backCover = {
                    content: mod.default,
                    index: 0,
                };
                return null;
            }

            return {
                content: mod.default,
                index: Number(path.split("/").pop()!.split("-")[0]),
            };
        })
    );

    // Można sortować po ID, jeśli trzeba
    return {
        sections: entries.filter(e => e !== null).sort((a, b) => a.index - b.index) as Section[],
        texts,
        spine: spine ?? undefined,
        backCover: backCover ?? undefined,
    };
}
