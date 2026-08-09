import type { ReactNode } from "react"

type TimelineItem = {
  year: string
  title: string
  description: string
  icon: ReactNode
}

export default function TimelineElement({
  items,
  accentColor = "#ad5189",
}: {
  items: TimelineItem[]
  accentColor?: string
}) {
  return (
    <div className="flex flex-col gap-4">
      {items.map((item, index) => (
        <div key={index} className="relative">
          {/* Vertical line */}
          {index < items.length - 1 && (
            <div
              className="absolute left-5 top-10 bottom-0 w-0.5"
              style={{ backgroundColor: `${accentColor}40` }}
            ></div>
          )}

          {/* Timeline item */}
          <div className="flex flex-col">
            {/* Icon and year */}
            <div className="flex items-center gap-2 mb-1">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white z-10"
                style={{ backgroundColor: accentColor }}
              >
                {item.icon}
              </div>
              <div
                className="text-sm font-medium px-2 py-0.5 rounded-full"
                style={{ backgroundColor: `${accentColor}20`, color: accentColor }}
              >
                {item.year}
              </div>
            </div>

            {/* Content */}
            <div className="ml-12 -mt-1">
              <h4 className="text-sm font-bold">{item.title}</h4>
              <p className="text-xs text-gray-600">{item.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

