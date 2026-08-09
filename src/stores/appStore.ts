import {makeAutoObservable} from "mobx";

export class AppStore {
    private loadingState: {
        [id: string]: boolean;
    } = {};
    realMedia: 'ebook' | 'print' = 'ebook';
    texts: Record<string, string> = {};
    mode: 'cover' | undefined;

    startLoading(id: string) {
        if (typeof this.loadingState[id] === 'undefined') {
            this.loadingState[id] = true;
        }
    }

    stopLoading(id: string) {
        this.loadingState[id] = false;
    }

    get loadingProgress(): {total: number, current: number} {
        const total = Object.keys(this.loadingState).length;
        const current = Object.keys(this.loadingState).filter(key => !this.loadingState[key]).length;
        return {total, current};
    }

    constructor() {
        makeAutoObservable(this);
    }
}

export const appStore = new AppStore();