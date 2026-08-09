import {Rocket, Sparkles, Terminal} from "lucide-react";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";

const BackCover = () => (
    <div
        className="w-full h-full relative border-r-8 border-yellow-400 overflow-hidden"
        style={{
            // background: 'url("/rocket.jpg")',
            background: "linear-gradient(to bottom, #000000, #050520, #000000)",
        }}
    >
        {/* Constellation effect */}
        <div className="absolute inset-0">
            {Array.from({length: 100}).map((_, i) => (
                <div
                    key={i}
                    className="absolute bg-white rounded-full"
                    style={{
                        width: `${Math.random() * 2 + 1}px`,
                        height: `${Math.random() * 2 + 1}px`,
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        opacity: Math.random() * 0.8 + 0.2,
                    }}
                ></div>
            ))}
        </div>

        {/* Orbit lines */}
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[300px] h-[300px] rounded-full border border-cyan-500/20 animate-pulse"></div>
            <div className="absolute w-[400px] h-[400px] rounded-full border border-blue-400/10"></div>
            <div className="absolute w-[500px] h-[500px] rounded-full border border-purple-500/5"></div>
        </div>

        {/* Terminal window with code */}
        <div
            className="absolute top-12 left-1/2 transform -translate-x-1/2 w-[80%] bg-gray-900/80 rounded-lg overflow-hidden border border-gray-700 backdrop-blur-sm">
            <div className="flex items-center bg-gray-800 px-4 py-2">
                <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="ml-4 text-xs text-gray-400">launch_sequence.ai</div>
            </div>
            <div className="p-4 font-mono text-sm">
                <Txt className="justify text-white">
                    Masz świetny pomysł na aplikację, ale nie jesteś programistą? Nic straconego! Kodujesz aplikację z
                    AI i przychodzi ten moment... wypuszczenia jej na świat!
                    <br/><br/>
                    Dzięki "AI Code to Launch" dowiesz się, jak uniknąć typowych błędów, zabezpieczyć swój kod przed
                    wyciekiem danych oraz zadbać o cyberbezpieczeństwo swojej aplikacji. Poznasz skuteczne metody
                    zarządzania projektem, debugowania oraz kontroli jakości kodu generowanego przez AI. Zdobędziesz
                    również praktyczną wiedzę dotyczącą aspektów prawnych i bezpieczeństwa danych w świecie AI.
                    <br/><br/>
                    Zapomnij o technicznych barierach i zacznij działać! Z "AI Code to Launch" Twój startup lub
                    aplikacja wystartują szybciej, bezpieczniej i efektywniej, niż myślisz.
                </Txt>
            </div>
        </div>

        {/* Floating elements */}
        {/*<div className="absolute top-[50%] right-[20%] transform -translate-y-1/2 rotate-12">*/}
        {/*    <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm p-3 rounded-lg border border-cyan-500/30">*/}
        {/*        <Terminal className="text-cyan-400 w-8 h-8" />*/}
        {/*    </div>*/}
        {/*</div>*/}

        {/*<div className="absolute top-[57%] right-[50%] transform -translate-y-1/2 -rotate-6">*/}
        {/*    <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm p-3 rounded-lg border border-purple-500/30">*/}
        {/*        <Code className="text-purple-400 w-8 h-8" />*/}
        {/*    </div>*/}
        {/*</div>*/}

        {/*<div className="absolute top-[55%] right-[80%] transform -translate-y-1/2 rotate-3">*/}
        {/*    <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-sm p-3 rounded-lg border border-yellow-500/30">*/}
        {/*        <Zap className="text-yellow-400 w-8 h-8" />*/}
        {/*    </div>*/}
        {/*</div>*/}

        {/* Subtle book description */}
        <div className="absolute bottom-55 left-1/2 transform -translate-x-1/2 w-[80%] text-center">
            <p className="text-lg text-yellow-400 font-light mb-6 italic">
                Nie trać czasu na błędy! <br/> "AI Code to Launch" to Twój skrót do sukcesu w starcie aplikacji z AI.
            </p>

            <div className="flex justify-center space-x-12 text-white/80 text-sm">
                <div className="flex flex-col items-center">
                    <Sparkles className="text-yellow-400 w-5 h-5 mb-2"/>
                    <p>Vibe Coding</p>
                </div>
                <div className="flex flex-col items-center">
                    <Terminal className="text-cyan-400 w-5 h-5 mb-2"/>
                    <p>Bezpieczeństwo</p>
                </div>
                <div className="flex flex-col items-center">
                    <Rocket className="text-purple-400 w-5 h-5 mb-2"/>
                    <p>Start apki</p>
                </div>
            </div>
        </div>

        {/* Barcode placeholder - positioned according to template */}
        <div
            className="absolute bottom-8 right-3 w-[54mm] h-[33mm] bg-white backdrop-blur-sm rounded-md border border-white/20 flex items-center justify-center">
            &nbsp;
        </div>

    </div>
);

export default BackCover;