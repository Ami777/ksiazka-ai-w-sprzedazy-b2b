import {ReactNode} from "react";

export const FullscreenColor = ({ color, children, className }: { color: string, className?: string, children: ReactNode }) => (
    <>
        <div className={`full-background full-abs ${className ?? ''}`}>
            <div className="h-full" style={{backgroundColor: color}}>&nbsp;</div>
        </div>
        {children}
        <div className="full-background full-abs"></div>
    </>
)