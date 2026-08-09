import {FullscreenContent} from "@/book-elements/layout/FullscreenContent/FullscreenContent.tsx";
import QuotePage from "@/components/quote-page.tsx";
import {useChapterColorSchema} from "@/contexts/chapter-color-schema.context.ts";

export interface QuotePageProps {
    keyword: string
    quote: string
    author?: string
    backgroundColor?: string
    accentColor?: string
    keywordColorOverride?: string;
}


export const FullscreenQuote = (props: QuotePageProps) => {
    const {lightBg, accent, accentTextOverride} = useChapterColorSchema();

    return (
        <FullscreenContent>
            <QuotePage accentColor={accent} backgroundColor={lightBg} keywordColorOverride={accentTextOverride} {...props}/>
        </FullscreenContent>
    );
};
