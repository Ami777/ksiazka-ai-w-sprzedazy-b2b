import {trans} from "@/utils/trans.ts";

export interface ChapterIntroProps {
  chapterNumber: number
  title: string
  subtitle: string
  color: string
  accentColor: string
  titleClassName?: string
}

export default function ChapterIntro({
  chapterNumber,
  title,
  subtitle,
  color,
  accentColor,
  titleClassName,
}: ChapterIntroProps) {
  return (
    <div className={`h-full flex flex-col full-background-padding no-chapter-title`} style={{background: color}}>
      <div className="flex-1 flex flex-col justify-center p-8">
        <div className="max-w-xl">
          <div className="mb-8">
            <div className={`w-16 h-1 mb-4`} style={{background: accentColor}}></div>
            <p className="text-lg font-medium mb-0">{trans("chapter", {chapterNumber})}</p>
            <h1 className={`mt-0 font-bold tracking-tight bold uppercase toc ${titleClassName || ''}`}>{title}</h1>
          </div>
          <p className="text-xl mt-8">{subtitle}</p>
        </div>
      </div>
    </div>
  )
}
