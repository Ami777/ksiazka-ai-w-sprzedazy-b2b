import {useRef} from "react";

const counters = new Map();

export function useInstanceCounter(key: string, shouldWork?: boolean) {
    const ref = useRef(0);

    if (ref.current === 0 && shouldWork) {
        const prev = counters.get(key) || 0;
        const next = prev + 1;
        counters.set(key, next);
        ref.current = next;
    }

    return ref.current;
}