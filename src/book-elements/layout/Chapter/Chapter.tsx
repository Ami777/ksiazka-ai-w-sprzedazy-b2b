import {ReactNode} from "react";
import ChapterIntro, {ChapterIntroProps} from "@/components/chapter-intro.tsx";
import {FullscreenContent} from "@/book-elements/layout/FullscreenContent/FullscreenContent.tsx";
import {useInstanceCounter} from "@/hooks/use-instance-counter.ts";
import {
    ChapterColorSchema,
    ChapterColorSchemaContext,
    useChapterColorSchema
} from "@/contexts/chapter-color-schema.context.ts";
import {appStore} from "@/stores/appStore.ts";
import {observer} from "mobx-react";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

interface Props {
    children: ReactNode;
    bookmark?: {
        title: string;
    };
    colorSchema?: ChapterColorSchema;
    intro?: Partial<Omit<ChapterIntroProps, 'chapterNumber'>> & Pick<ChapterIntroProps, 'title' | 'subtitle'>;
}

export const Chapter = observer(({children, bookmark, intro, colorSchema}: Props) => {
    const inheritedColorSchema = useChapterColorSchema(); // <- pobierz z nadrzędnego kontekstu
    const effectiveColorSchema = colorSchema ?? inheritedColorSchema;

    const chapterNumber = useInstanceCounter('chapter', !!intro);

    return (
        <ChapterColorSchemaContext.Provider value={effectiveColorSchema}>
            {!intro && <PB/>}
            {
                intro && (
                    <FullscreenContent className={appStore.realMedia === 'print' ? 'medium-print-chapter' : ''}>
                        <ChapterIntro color={effectiveColorSchema.lightBg}
                                      accentColor={effectiveColorSchema.accent} {...intro} chapterNumber={chapterNumber}/>
                    </FullscreenContent>
                )
            }
            {
                bookmark && (
                    <div className="section-title"
                         style={{
                             backgroundColor: effectiveColorSchema.accent,
                             color: effectiveColorSchema.textOnAccent
                         }}>{bookmark.title}</div>
                )
            }
            {children}
            {
                bookmark && (
                    <div className="section-title" style={{backgroundColor: 'transparent'}}></div>
                )
            }
        </ChapterColorSchemaContext.Provider>
    )
})