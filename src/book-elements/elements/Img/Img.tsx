import {useEffect} from "react";
import {appStore} from "../../../stores/appStore.ts";

export const Img = ({src, className, screen}: {src: string, className?: string, screen?: boolean}) => {
    useEffect(() => {
        appStore.startLoading(`img-${src}`);
    })

    return <img src={src} alt="" className={`mb-5 ${className || ''} ${screen ? "rounded-md shadow-md" : ""}`} onLoad={() => appStore.stopLoading(`img-${src}`)}/>
}