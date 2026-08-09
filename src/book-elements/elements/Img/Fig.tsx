import {ReactNode, useEffect} from "react";
import {appStore} from "../../../stores/appStore.ts";

export const Fig = ({src, className, children, figCaptionNoHyphens, screen}: {screen?: boolean, src: string, className?: string, figCaptionNoHyphens?: boolean, children: ReactNode}) => {
    useEffect(() => {
        appStore.startLoading(`img-${src}`);
    })

    return <figure className={`mb-5 ${className || ''}`}>
        <img src={src} alt="" onLoad={() => appStore.stopLoading(`img-${src}`)} className={screen ? "rounded-md shadow-md" : ""}/>
        <figcaption className={`${figCaptionNoHyphens ? "hyphens-none!" : ""} ${screen ? "mt-1" : ""}`}>{children}</figcaption>
    </figure>
}