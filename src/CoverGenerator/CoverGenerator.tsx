import {observer} from "mobx-react";
import {Section} from "@/utils/content-loader.ts";
import coverStyleOverride from "./cover-style-override.css?raw";
import {ElementType, useEffect} from "react";

/**
 * To change dimensions etc:
 * 1. Go to: https://kdp.amazon.com/cover-calculator
 * 2. Change dimensions in cover-style-override.css!!
 */

export const CoverGenerator = observer(({frontCover, backCover, spine}: {
    frontCover: Section;
    spine: Section;
    backCover: Section;
}) => {
    function injectStyle(cssString: string) {
        const style = document.createElement("style");
        style.textContent = cssString;

        document.head.appendChild(style);
    }

    useEffect(() => {
        injectStyle(coverStyleOverride);
    }, []);

    const FrontComponent = frontCover.content as ElementType;
    const BackComponent = backCover.content as ElementType;
    const SpineComponent = spine.content as ElementType;

    if (!backCover || !spine) {
        return <h1>BackCover or Spine is missing</h1>
    }

    return <div id="book-full-cover" className="flex flex-row">
        <div id="book-cover-back">
            <BackComponent/>
        </div>
        <div id="book-cover-spine">
            <SpineComponent/>
        </div>
        <div id="book-cover-front">
            <FrontComponent/>
        </div>
    </div>
})