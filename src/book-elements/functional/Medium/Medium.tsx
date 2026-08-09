import {observer} from "mobx-react";
import {ReactNode} from "react";
import {appStore} from "@/stores/appStore.ts";

export const Medium = observer(({children, medium}: {children: ReactNode, medium: 'ebook' | 'print'}) => {
    if (medium !== appStore.realMedia) {
        return null;
    }

    return children;
});