// Some kind of bug - it doesn't work!

export const CrossRefPage = ({id}: { id: string }) => (
    <a className="cross-ref-page" href={`#${id}`}>Page</a>
)