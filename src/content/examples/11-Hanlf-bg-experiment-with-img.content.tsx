import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Img} from "@/book-elements/elements/Img/Img.tsx";
import {FullscreenColor} from "@/book-elements/layout/FullscreenColor/FullscreenColor.tsx";

const Content = () => (
    <>
        <Chapter
        >
            <FullscreenColor color="var(--logo-color-dark)" className="h-1/3">
                <Img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Test.svg/1200px-Test.svg.png"/>
            </FullscreenColor>
        </Chapter>

        <Chapter
        >
            <FullscreenColor color="var(--logo-color-dark)" className="w-1/5">
                <Img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Test.svg/1200px-Test.svg.png"/>
            </FullscreenColor>
        </Chapter>
    </>
)

export default Content;