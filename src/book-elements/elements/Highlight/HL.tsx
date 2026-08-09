import {ReactNode} from "react";
import {useChapterColorSchema} from "@/contexts/chapter-color-schema.context.ts";

export const HL = ({children}: {children: ReactNode}) => {
    const {lightBg} = useChapterColorSchema();

    return (
        <span className="px-1"
              style={{backgroundColor: `color-mix(in srgb, ${lightBg}, transparent 30%)`}}>
            {children}
        </span>
    );
}