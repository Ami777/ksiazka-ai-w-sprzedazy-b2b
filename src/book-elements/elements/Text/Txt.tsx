import {ReactNode} from "react";

interface Props {
    className?: string;
    children: ReactNode;
}

export const Txt = ({children,  className}: Props) => (
    <p className={`${className ? ` ${className}` : ''}`}>{children}</p>
)