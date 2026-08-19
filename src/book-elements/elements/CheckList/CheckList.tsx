import {AutoQr} from "@/book-elements/elements/AutoQr/AutoQr.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";
import {CONFIG} from "@/config/config.ts";
import {useChapterColorSchema} from "@/contexts/chapter-color-schema.context.ts";

type ChecklistItem = {
    title: string
    description?: string
    checked?: boolean
    pb?: boolean
}

export function CheckList({
                              items,
                              accentColor,
                              qr,
                          }: {
    items: ChecklistItem[];
    accentColor?: string;
    qr?: { id: string };
}) {
    const {accent} = useChapterColorSchema();
    const actualAccent = accentColor || accent;

    return (
        <div className="space-y-6 break-inside-avoid-page">
            {qr && (
                <AutoQr id={`checklist-${CONFIG.lang}-${qr.id}`}
                        checklist={items.map(it => `${it.title}${it.description ? `: \n${it.description}` : ''}`)}
                        className="w-1/5 float-right m-2 mt-0"/>
            )}
            {items.map((item, index) => (
                <div key={index} className="flex">
                    {/* Checkbox */}
                    <div className="mr-4 flex-shrink-0 mt-1">
                        <div
                            className="w-8 h-8 border-3 rounded flex items-center justify-center"
                            style={{
                                borderColor: actualAccent,
                                backgroundColor: item.checked ? actualAccent : "transparent",
                            }}
                        >
                            {item.checked && (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="text-white"
                                >
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                            )}
                        </div>
                    </div>

                    {/* Content */}
                    <div>
                        <h3 className="text-xl font-bold mb-1 bold">{item.title}</h3>
                        {item.description && <p className="text-base  justify mb-0 break-inside-auto">{item.description}</p>}
                    </div>

                    {item.pb && <PB/>}
                </div>
            ))}
            <div className="clear-right">&nbsp;</div>
        </div>
    )
}
