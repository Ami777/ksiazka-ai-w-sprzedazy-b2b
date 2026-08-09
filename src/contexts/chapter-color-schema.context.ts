import { createContext, useContext } from "react";

export interface ChapterColorSchema {
    accent: string;
    textOnAccent: string;
    lightBg: string;
    accentTextOverride?: string;
}

export const ChapterColorSchemaContext = createContext<ChapterColorSchema>({
    accent: 'var(--logo-color-light)',
    textOnAccent: 'white',
    lightBg: '#ffe1f1',
});

export const useChapterColorSchema = () => {
    const context = useContext(ChapterColorSchemaContext);
    if (context === undefined) {
        throw new Error("useChapterColorSchema must be used within a Chapter component");
    }
    return context;
};