import {Img} from "@/book-elements/elements/Img/Img.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {Medium} from "@/book-elements/functional/Medium/Medium.tsx";

const Content = () => (
    <Medium medium="ebook">
        <center className="break-after-page">
            <Img src="https://aireveo.com/images/logo.svg" className="w-1/4"/>
            <h1>AI Code to Launch</h1>
            <h2>How Not To F**k Up Your AI-Generated App's Release</h2>
            <br/><br/><br/>
            <Txt>Jakub Król</Txt>
        </center>
    </Medium>
)

export default Content;