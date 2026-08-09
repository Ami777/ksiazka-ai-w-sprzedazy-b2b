import { useState } from "react"
import { ChevronLeft, ChevronRight, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function BookCovers() {
    const [currentIndex, setCurrentIndex] = useState(0)

    const covers = [
        {
            style: "Geometric",
            bgColor: "bg-gradient-to-br from-purple-600 to-blue-500",
            titleColor: "text-white",
            subtitleColor: "text-gray-100",
            pattern: "geometric-pattern",
            accent: "border-l-8 border-yellow-400",
        },
        {
            style: "Minimalist",
            bgColor: "bg-white",
            titleColor: "text-black",
            subtitleColor: "text-gray-700",
            pattern: "minimalist-pattern",
            accent: "border-t-8 border-red-500",
        },
        {
            style: "Bold Typography",
            bgColor: "bg-black",
            titleColor: "text-white",
            subtitleColor: "text-gray-300",
            pattern: "typography-pattern",
            accent: "border-r-8 border-green-400",
        },
        {
            style: "Colorful Abstract",
            bgColor: "bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-500",
            titleColor: "text-white",
            subtitleColor: "text-white/80",
            pattern: "abstract-pattern",
            accent: "border-b-8 border-blue-400",
        },
        {
            style: "Tech Futuristic",
            bgColor: "bg-gradient-to-b from-slate-900 to-slate-700",
            titleColor: "text-cyan-400",
            subtitleColor: "text-gray-300",
            pattern: "tech-pattern",
            accent: "border-l-8 border-cyan-500",
        },
    ]

    const nextCover = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % covers.length)
    }

    const prevCover = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + covers.length) % covers.length)
    }

    const currentCover = covers[currentIndex]

    // This would be a real download function in a production app
    const downloadCover = () => {
        alert("In a real application, this would download the current cover design.")
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-100">
            <h1 className="text-2xl font-bold mb-8">Book Cover Designs</h1>

            <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" onClick={prevCover}>
                    <ChevronLeft className="h-4 w-4" />
                </Button>

                <Card className="relative overflow-hidden shadow-xl">
                    <div
                        className={`flex flex-col items-center justify-between p-8 ${currentCover.bgColor} ${currentCover.accent}`}
                        style={{ width: "300px", height: "450px" }}
                    >
                        {/* Pattern overlay */}
                        <div className={`absolute inset-0 opacity-10 ${currentCover.pattern}`}>
                            {currentCover.pattern === "geometric-pattern" && (
                                <div className="absolute inset-0 grid grid-cols-6 grid-rows-12">
                                    {Array.from({ length: 72 }).map((_, i) => (
                                        <div key={i} className={`border border-white/20 ${i % 5 === 0 ? "bg-white/10" : ""}`}></div>
                                    ))}
                                </div>
                            )}
                            {currentCover.pattern === "tech-pattern" && (
                                <div className="absolute inset-0">
                                    {Array.from({ length: 20 }).map((_, i) => (
                                        <div
                                            key={i}
                                            className="absolute bg-cyan-400/20"
                                            style={{
                                                height: "1px",
                                                width: `${Math.random() * 100}%`,
                                                top: `${Math.random() * 100}%`,
                                                left: `${Math.random() * 50}%`,
                                            }}
                                        ></div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Top section */}
                        <div className="w-full mb-auto">
                            <div className={`text-sm font-medium mb-2 ${currentCover.subtitleColor}`}>
                                {currentCover.style === "Bold Typography" ? "TECH SERIES" : "PROGRAMMING"}
                            </div>
                        </div>

                        {/* Middle section - Title */}
                        <div className="text-center mb-4 z-10">
                            <h2 className={`text-4xl font-extrabold mb-2 tracking-tight ${currentCover.titleColor}`}>
                                AI CODE
                                <br />
                                TO LAUNCH
                            </h2>
                            <div className={`text-lg font-medium mt-4 ${currentCover.subtitleColor}`}>
                                How Not To Mess Up Your
                                <br />
                                AI-Generated App's Release
                            </div>
                        </div>

                        {/* Bottom section - Author */}
                        <div className={`mt-auto text-center ${currentCover.subtitleColor}`}>
                            <div className="text-sm font-medium">
                                {currentCover.style === "Minimalist" ? "AUTHOR NAME" : "YOUR NAME HERE"}
                            </div>
                        </div>
                    </div>
                </Card>

                <Button variant="outline" size="icon" onClick={nextCover}>
                    <ChevronRight className="h-4 w-4" />
                </Button>
            </div>

            <div className="mt-6 flex flex-col items-center">
                <div className="text-lg font-medium mb-2">
                    Style: {currentCover.style} ({currentIndex + 1} of {covers.length})
                </div>
                <Button onClick={downloadCover} className="mt-2">
                    <Download className="mr-2 h-4 w-4" />
                    Download This Design
                </Button>
            </div>
        </div>
    )
}