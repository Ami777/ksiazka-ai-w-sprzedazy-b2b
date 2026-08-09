export function naiveHash(str: string): string {
    let hash = 2166136261; // offset basis (FNV-1a)
    for (let i = 0; i < str.length; i++) {
        hash ^= str.charCodeAt(i);
        hash = (hash * 16777619) >>> 0; // keep it 32-bit unsigned
    }
    return hash.toString(16); // return hex
}