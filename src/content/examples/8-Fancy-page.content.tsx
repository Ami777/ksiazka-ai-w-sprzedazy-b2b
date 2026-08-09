import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";

const Content = () => (
    <Chapter>
        <h1>Normal H1</h1>
        <h1 className="fancy">Fancy H!</h1>
        <h1 className="thin">Thin H1</h1>
        <h1 className="bold">Bold H1</h1>
        <h1 className="bold fancy">Bold Fancy H1</h1>
        <h1 className="thin fancy">Thin Fancy H1</h1>
        <Txt>
            SIalalalal <HL>Super istotna informacja!</HL> Bla bla bla
        </Txt>
        <Sidenote>Ważna informacja! Pamiętaj, że to nie wszystko HE HE</Sidenote>
    </Chapter>
)

export default Content;