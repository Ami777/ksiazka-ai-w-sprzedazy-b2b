import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {AutoQr} from "@/book-elements/elements/AutoQr/AutoQr.tsx";

const Content = () => (
    <Chapter
    >
        <AutoQr
            id="aireveo"
            url="https://aireveo.com"
            className="w-1/5"
        />
    </Chapter>
)

export default Content;