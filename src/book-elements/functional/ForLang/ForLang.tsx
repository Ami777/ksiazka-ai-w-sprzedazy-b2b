import {observer} from "mobx-react";
import {ReactNode} from "react";
import {CONFIG} from "@/config/config.ts";

export const ForLang = observer(({children, langs}: { children: ReactNode, langs: string[] }) => {
    if (!langs.includes(CONFIG.lang)) {
        return null;
    }

    return children;
});