import {FC, ReactNode} from "react";

export const FullscreenBgElement = ({children, bg, className, breakBefore, py, Icon}: {
    children: ReactNode,
    bg: string,
    className?: string,
    breakBefore?: boolean,
    py?: string,
    Icon?: FC<{ className?: string }>
}) => (
    <div
        className={`full-bg-element-container no-chapter-title relative ${breakBefore ? 'break-before-page' : ''} ${className ?? ''}`}
        style={{paddingTop: py, paddingBottom: py}}
    >
        <div
            className="full-bg-element"
            style={{background: bg, paddingTop: py, paddingBottom: py, marginBottom: py}}
        >
            &nbsp;
            {Icon && <Icon className="mb-5 h-[10mm] w-auto absolute left-[5mm] top-[5mm] grayscale"/>}
        </div>

        {children}
    </div>
)