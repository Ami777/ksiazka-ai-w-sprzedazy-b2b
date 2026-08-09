import {ReactNode} from "react";
import {useChapterColorSchema} from "@/contexts/chapter-color-schema.context.ts";

export const Sidenote = ({children}: {children: ReactNode}) => {
    const {accent} = useChapterColorSchema();

    return (
        <p className="my-4 p-4 border-l-4 justify bg-gray-50 italic text-sm"
           style={{borderColor: accent}}>
            {children}
        </p>
    );
}