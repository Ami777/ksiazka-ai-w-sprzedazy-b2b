import {FullscreenBgElement} from "@/book-elements/elements/FullscreenBgElement/FullscreenBgElement.tsx";
import {FC, ReactNode} from "react";
import {useChapterColorSchema} from "@/contexts/chapter-color-schema.context.ts";

export const TitleWithFullscreenBg = ({children, py, breakBefore, Icon, className}: {
    children: ReactNode,
    breakBefore?: boolean,
    Icon?: FC<{ className?: string }>
    className?: string,
    py?: string,
}) => {
    const {accent, textOnAccent} = useChapterColorSchema();

    return (
        <FullscreenBgElement bg={accent} breakBefore={breakBefore} py={py} className={className}>
            <h4 className="bold uppercase text-5xl flex flex-row-reverse" style={{color: textOnAccent}}>
                {
                    Icon && <span className="ml-3 mt-1 flex">
                        <Icon className="h-[10mm] min-w-[20mm] w-auto object-contain grayscale text-gray-500" />
                    </span>
                }
                <span className="mr-auto">
                    {children}
                </span>
            </h4>
        </FullscreenBgElement>
    );
}