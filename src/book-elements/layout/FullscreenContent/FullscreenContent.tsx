import {ReactNode} from "react";

export const FullscreenContent = ({children, className}: {children: ReactNode, className?: string}) => (
    <>
        <div className={`full-background full-abs ${className}`}>
            {children}
        </div>
        &nbsp;
        <div className="full-background full-abs"></div>
    </>
);