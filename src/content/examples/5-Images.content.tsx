import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {Img} from "@/book-elements/elements/Img/Img.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";
import {Fig} from "@/book-elements/elements/Img/Fig.tsx";

const Content = () => (
    <Chapter
        bookmark={{
            title: 'Images',
            bgColor: 'gray',
            textColor: 'black'
        }}
    >
        <h2 className="toc">Images!</h2>
        <Img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Test.svg/1200px-Test.svg.png"/>
        <Txt>Text</Txt>
        <Txt>Text</Txt>
        <PB></PB>
        <Txt>Text</Txt>
        <Fig src="https://upload.wikimedia.org/wikipedia/commons/d/d4/ESC_large_ISS008_ISS008-E-5604_Trinity_test_site_marked.jpg">
            Źródło: www.xyz.com
        </Fig>
    </Chapter>
)

export default Content;