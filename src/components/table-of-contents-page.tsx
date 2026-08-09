import {CSSProperties, useLayoutEffect, useState} from "react";
import {Chapter, TableOfContentsPageProps} from "@/book-elements/elements/TableOfContents/TableOfContents.tsx";

function extractChapters(): Chapter[] {
    const tocElements = Array.from(document.querySelectorAll<HTMLElement>('.toc'));

    const chapters: Chapter[] = [];
    let currentChapter: Chapter | null = null;
    let chapterCount = 0;
    let refCounter = 0;

    tocElements.forEach((el) => {
        const ref = String(refCounter++);
        el.dataset['chapterOrigIndex'] = ref;
        const tagName = el.tagName.toLowerCase();

        if (tagName === 'h1') {
            chapterCount++;
            const title = el.textContent?.trim() ?? '';
            currentChapter = {
                number: chapterCount.toString(),
                title,
                sections: [],
            };
            chapters.push(currentChapter);
        } else if (currentChapter) {
            const title = el.textContent?.trim() ?? '';
            currentChapter.sections.push({title, ref});
        }
    });

    return chapters;
}

const noBreakStyle = {
    breakInside: "avoid",
    pageBreakInside: "avoid",
    WebkitColumnBreakInside: "avoid",  // Safari / Paged.js
    MozColumnBreakInside: "avoid"      // Firefox
};

const chapterHeadingStyle = {
    breakInside: "avoid",
    pageBreakInside: "avoid",

    breakAfter: "avoid",          // ⟵ nowość
    pageBreakAfter: "avoid",      // ⟵ alias legacy
    WebkitColumnBreakInside: "avoid",
    MozColumnBreakInside: "avoid"
};

export default function TableOfContentsPage({
                                                backgroundColor = "bg-purple-50",
                                                accentColor = "#4f1d66",
                                                title
                                            }: TableOfContentsPageProps) {
    const [chapters, setChapters] = useState<Chapter[]>([]);

    useLayoutEffect(() => {
        const extracted = extractChapters();
        setChapters(extracted);
    }, []);

    const getSectionIcon = (type?: string) => {
        switch (type) {
            case "tweet":
                return "🐦";
            case "prompt":
                return "🤖";
            case "list":
                return "📋";
            case "quote":
                return "💬";
            case "profile":
                return "👤";
            default:
                return null;
        }
    };

    return (
        <div className={`min-h-full ${backgroundColor} flex flex-col`}>
            {/* tytuł strony */}
            <h1 className="text-center my-24 text-4xl font-semibold">
                {title}
            </h1>

            {/* główna zawartość */}
            <div className="flex-1 px-8 pb-8">
                <div className="max-w-xl mx-auto table-of-contents">
                    {chapters.map((chapter, chapterIndex) => (
                        <div key={chapterIndex} className="mb-10">
                            {/* nagłówek rozdziału – blokujemy łamanie */}
                            <div
                                className="flex items-center mb-4"
                                style={chapterHeadingStyle as unknown as CSSProperties}
                            >
                                <div
                                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4"
                                    style={{ backgroundColor: accentColor }}
                                >
                                    {chapter.number}
                                </div>
                                <h2 className="text-2xl font-bold">
                                    {chapter.title}
                                </h2>
                            </div>

                            {/* sekcje rozdziału */}
                            <div className="ml-16 space-y-3">
                                {chapter.sections.map(
                                    (section, sectionIndex) => (
                                        <div
                                            key={sectionIndex}
                                            className="flex items-center justify-between group"
                                            style={noBreakStyle as unknown as CSSProperties} // blokujemy łamanie wiersza sekcji
                                        >
                                            <div className="flex items-center">
                                                {getSectionIcon(
                                                    section.type
                                                ) && (
                                                    <span
                                                        className="mr-2 text-lg"
                                                        aria-hidden="true"
                                                    >
                                                        {getSectionIcon(
                                                            section.type
                                                        )}
                                                    </span>
                                                )}
                                                <span className="text-lg">
                                                    {section.title}
                                                </span>
                                            </div>

                                            <div className="flex items-center">
                                                {/* linia z kropkami */}
                                                <div className="w-16 mx-4 border-b border-dotted border-gray-400 group-hover:border-gray-600" />
                                                {/* numer strony */}
                                                <div
                                                    data-chapter-ref-index={
                                                        section.ref
                                                    }
                                                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium"
                                                    style={{
                                                        backgroundColor: `${accentColor}20`,
                                                        color: accentColor
                                                    }}
                                                >
                                                    &nbsp;
                                                </div>
                                            </div>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>
                    ))}

                    {/* elementy dekoracyjne */}
                    <div className="mt-12 flex justify-between items-center">
                        <div className="w-1/3 h-px bg-gray-300" />
                        <div
                            className="w-6 h-6 rounded-full"
                            style={{ backgroundColor: accentColor }}
                        />
                        <div className="w-1/3 h-px bg-gray-300" />
                    </div>
                </div>
            </div>
        </div>
    );
}

