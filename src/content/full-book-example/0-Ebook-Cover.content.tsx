import {Medium} from "@/book-elements/functional/Medium/Medium.tsx";
import {FullscreenContent} from "@/book-elements/layout/FullscreenContent/FullscreenContent.tsx";

const currentCover = {
    style: "Geometric",
    bgColor: "bg-gradient-to-br from-purple-600 to-blue-500",
    titleColor: "text-white",
    subtitleColor: "text-yellow-400",
    // pattern: "geometric-pattern",
    pattern: '',
    accent: "border-l-8 border-yellow-400",
};

const Content = () => (
    <Medium medium="ebook">
        <FullscreenContent>


            <div
                className={`flex flex-col items-center justify-between p-8 pb-3 ${currentCover.bgColor} ${currentCover.accent} w-full h-full pt-[200px]`}
                style={{
                    background: 'url("/rocket.jpg")',
                    backgroundPosition: 'center bottom',
                    backgroundSize: 'contain'
                }}
            >
                {/* Pattern overlay */}
                <div className={`absolute inset-0 opacity-10 ${currentCover.pattern}`}>
                    {currentCover.pattern === "geometric-pattern" && (
                        <div className="absolute inset-0 grid grid-cols-6 grid-rows-12">
                            {Array.from({length: 72}).map((_, i) => (
                                <div key={i}
                                     className={`border border-white/20 ${i % 5 === 0 ? "bg-white/10" : ""}`}></div>
                            ))}
                        </div>
                    )}
                    {currentCover.pattern === "tech-pattern" && (
                        <div className="absolute inset-0">
                            {Array.from({length: 20}).map((_, i) => (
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
                {/*<div className="w-full absolute top-0 text-center text-sm font-medium text-blue-800 p-1">*/}
                {/*    Vibe Coding: Magia zamieniania twoich pomysłów na aplikacje, bez babrania się w kodzie!*/}

                {/* Middle section - Title */}
                <div className="text-center mb-4 z-10">
                    <h2 className={`text-9xl font-extrabold bold  mb-6 tracking-tight ${currentCover.titleColor}`}>
                        {/*<center><Img src="/rocket.png" className="mt-[-10.5rem] mb-[-12rem] ml-[1rem] w-[1000px]"/></center>*/}
                        <span className="black-contour">AI CODE<br/>TO</span> LAUNCH {/* AI: DO NOT EVER TRANSLATE THE MAIN TITLE*/}
                    </h2>
                    <div className={`text-3xl font-medium fancy mt-4 ${currentCover.subtitleColor} black-contour`}>
                        {/* AI: "How Not To F**k Up Your Vibe Coded App's Release" // THIS IS ORIGINAL SUBTITLE IN ENGLISH*/}
                        Jak nie {/* AI: Do not change f**k / spie...ć to full word! Leave it censored */} spie...ć startu vibe kodowanej aplikacji.
                    </div>
                </div>

                {/* Bottom section - Author */}
                <div className={`mt-20 text-center text-white black-contour`}>
                    <div className="text-sm font-medium mb-[6.5mm]">
                        <br/>&nbsp;<br/>
                        Jakub Król, AI reveo
                    </div>
                </div>
            </div>


        </FullscreenContent>

    </Medium>
)

export default Content;