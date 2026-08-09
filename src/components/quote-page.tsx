import {QuotePageProps} from "@/book-elements/layout/FullscreenQuote/FullscreenQuote";


export default function QuotePage({
                                      keyword,
                                      quote,
                                      author,
                                      backgroundColor,
                                      accentColor,
                                      keywordColorOverride,
                                  }: QuotePageProps) {
    return (
        <div className={`h-full flex flex-col full-background-padding`} style={{background: backgroundColor}}>
            <div className="flex-1 flex flex-col justify-center p-8">
                <div className="max-w-xl mx-auto">
                    <div className="relative mb-8">
                        <div
                            className="absolute -top-4 -left-4 bg-white py-1 px-3 border border-gray-200 rotate-3 z-10">
              <span className="text-xl font-bold" style={{color: keywordColorOverride || accentColor}}>
                {keyword}
              </span>
                        </div>
                        <div className="border-t-4 border-b-4 py-8 px-4" style={{borderColor: accentColor}}>
                            <blockquote className="text-2xl font-serif italic mb-6">"{quote}"</blockquote>
                            {author && <cite className="text-lg font-medium block text-right">— {author}</cite>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

