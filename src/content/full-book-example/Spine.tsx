import {RocketIcon} from "lucide-react";
import {Img} from "@/book-elements/elements/Img/Img.tsx";

const Spine = () => (
    <div
        className="h-full w-full relative flex items-center justify-center"
        style={{
            background: "linear-gradient(to right, #000000, #0a0a2a)",
        }}
    >
        {/* Spine content - vertical text */}
        <div className="absolute inset-0 flex flex-col items-center justify-between py-8 px-[2mm]">
            {/* Top icon */}
            <RocketIcon className="text-white w-8 h-8" style={{
                transform: "rotate(270deg)",
            }}/>

            {/* Title - vertical text */}
            <h1
                className="text-white bold text-2xl tracking-wider black-contour"
                style={{
                    writingMode: "vertical-rl",
                    transform: "rotate(180deg)",
                }}
            >
                AI Code to Launch
            </h1>

            {/* Author name - vertical text */}
            <div
                className="text-white text-sm"
                style={{
                    writingMode: "vertical-rl",
                    transform: "rotate(180deg)",
                }}
            >
                Jakub Król
            </div>

            {/* Bottom icon */}
            <Img src="/ai-sygnet.png"/>
        </div>
    </div>
);

export default Spine;