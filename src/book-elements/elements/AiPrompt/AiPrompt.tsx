import {trans} from "@/utils/trans.ts";
import {AutoQr} from "@/book-elements/elements/AutoQr/AutoQr.tsx";
import {observer} from "mobx-react";
import {CONFIG} from "@/config/config.ts";
import {useChapterColorSchema} from "@/contexts/chapter-color-schema.context.ts";

export const AiPrompt = observer(({prompt, response, qr, title}: {
    title?: string,
    prompt?: string,
    response?: string,
    qr?: { id: string }
}) => {
    const {accent, accentTextOverride} = useChapterColorSchema();

    if (!CONFIG.lang) {
        return null;
    }

    if (qr && !qr.id) {
        return <h1 className="fatal-error">Set unique ID if you use ID in QR!</h1>;
    }

    return (
        <div className="space-y-3 mb-5">
            {/* Prompt */}
            {
                prompt && (
                    <div
                        className="bg-white-by-medium p-4 rounded-t-lg border-l-4"
                        style={{borderColor: accent}}
                    >
                        <div className={qr ? "gap-4 items-start" : ""}>
                            <div>
                                <div
                                    className="text-xs uppercase tracking-wider mb-1 font-semibold"
                                    style={{color: accentTextOverride || accent}}
                                >
                                    {title || trans("prompt")}
                                </div>
                                <div className="text-sm">
                                    {qr && (
                                        <AutoQr id={`prompt-${CONFIG.lang}-${qr.id}`} text={prompt}
                                                className="w-1/5 float-right m-2 mt-0"/>
                                    )}
                                    <div className="monospaced whitespace-pre-wrap">{prompt}</div>
                                    <div className="clear-right">&nbsp;</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }

            {/* Response */}
            {
                response && (
                    <div className="bg-gray-50 p-4 rounded-b-lg border border-gray-200">
                        <div
                            className="text-xs uppercase tracking-wider mb-1 font-semibold ">{trans('response')}</div>
                        <div className="text-base whitespace-pre-line">{response}</div>
                    </div>
                )
            }
        </div>
    );
})