import {appStore} from "@/stores/appStore.ts";

export const trans = (id: string, args?: Record<string, unknown>) => {
    let text = appStore.texts[id];
    if (!text) {
        console.warn(`[i18n] Missing translation for '${id}'`);
        return id;
    }

    if (args) {
        for (const key in args) {
            text = text.replace(`{{${key}}}`, args[key] as string);
        }
    }

    return text;
}