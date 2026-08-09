import {EmptyPage} from "@/book-elements/layout/EmptyPage/EmptyPage.tsx";
import {Medium} from "@/book-elements/functional/Medium/Medium.tsx";
import { Txt } from "@/book-elements/elements/Text/Txt";

const Content = () => (
    <>
        <div className="h-full flex flex-col justify-end items-center">
            <Txt className="text-gray-400 text-sm">&copy; 2025 Jakub Król, wszelkie prawa zastrzeżone, AI reveo</Txt>
        </div>
        <Medium medium="print">
            <EmptyPage/>
        </Medium>
    </>
)

export default Content;