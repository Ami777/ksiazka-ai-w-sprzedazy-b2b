import {useEffect, useState} from "react";
import {ScreenshotsTool} from "../../ScreenshotsTool.tsx";

interface AfterRenderToolsProps {
    pagesCount?: number;
    media: 'ebook' | 'print';
}

export const AfterRenderTools = ({pagesCount, media}: AfterRenderToolsProps) => {
    const [invlisibleFigs, setinvlisibleFigs] = useState<Element[]>([]);

    useEffect(() => {
        setinvlisibleFigs([...document.querySelectorAll('figure:not(:has(img))')]);
    }, []);

    return (
        <>
            <strong>Tools </strong>
            <span>{pagesCount} pages </span>
            {
                invlisibleFigs.length > 0 && (
                    <>
                        <strong className="text-red-500">
                            {invlisibleFigs.length} invisible figs{' '}
                        </strong>
                        <button onClick={() => {
                            invlisibleFigs[0].scrollIntoView({block: "center"});
                        }}>Go to first
                        </button>
                    </>
                )
            }
            <ScreenshotsTool media={media}/>
        </>
    )
}