import {ReactNode} from "react";
import {PB} from "@/book-elements/elements/PB/PB.tsx";
import {useChapterColorSchema} from "@/contexts/chapter-color-schema.context.ts";

type NumberedItem = {
    title: ReactNode
    description: ReactNode
    /**
     * Use pb if text is overflowing, destroying the layout. It will insert page break AFTER this element.
     */
    pb?: boolean
}

export default function NumberedList({
                                         items,
                                         accentColor,
                                     }: {
    items: NumberedItem[]
    accentColor?: string
}) {
    // @AI-COMPONENTS-CUT-HERE

    const {accent, textOnAccent} = useChapterColorSchema();
    const actualAccent = accentColor || accent;

    let number = 1;
    return (
            <div className="max-w-xl mx-auto my-5">
                {/* Numbered items */}
                <div className="space-y-5">
                    {items.map((item, index) => (
                        <div key={index} className="break-inside-avoid-page">
                            <div className="flex">
                                {/* Number */}
                                <div className="mr-4 flex-shrink-0">
                                    <div
                                        className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg"
                                        style={{backgroundColor: actualAccent, color: textOnAccent}}
                                    >
                                        {number++}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="min-w-0">
                                    <h3 className="text-xl font-bold mb-2 bold">{item.title}</h3>
                                    {/* Wrapping description so it can break inside */}
                                    <div className="break-inside-auto">
                                        <p className="text-base  text-justify mb-0">{item.description}</p>
                                    </div>
                                </div>
                            </div>

                            {item.pb && <PB />}
                        </div>

                    ))}
                </div>
            </div>
    )
}

