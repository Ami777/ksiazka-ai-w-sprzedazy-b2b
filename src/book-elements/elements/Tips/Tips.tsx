import {useChapterColorSchema} from "@/contexts/chapter-color-schema.context.ts";

export const Tips = ({tips, title}: {title: string, tips: string[]}) => {
    const {accent, textOnAccent, accentTextOverride} = useChapterColorSchema();

    return (
        <div className="mt-8 bg-white-by-medium p-4 rounded-lg border border-gray-200 mb-5 break-inside-avoid-page">
            <h3 className="text-lg font-semibold mb-3" style={{color: accentTextOverride || accent}}>
                {title}
            </h3>
            <ul className="space-y-2">
                {tips.map((tip, index) => (
                    <li key={index} className="flex items-start">
                        <span
                            className="w-5 h-5 rounded-full mr-2 flex-shrink-0 flex items-center justify-center text-xs font-bold"
                            style={{backgroundColor: accent, color: textOnAccent}}
                        >
                          {index + 1}
                        </span>
                        <span className="break-inside-auto">{tip}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}