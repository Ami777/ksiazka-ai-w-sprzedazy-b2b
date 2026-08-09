import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {Fig} from "@/book-elements/elements/Img/Fig.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {AiCrIntroPart} from "./AiCrIntoPart.tsx";
import {AiCrInstallInstructionsPart} from "./AiCrInstallInstructionsPart.tsx";
import {AiCrUseInstructionsPart} from "./AiCrUseInstructionsPart.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

export const AiCrPart = () => (
    <>
        <AiCrIntroPart/>

        <PB/>

        <h3 className="toc">AI Code Review</h3>

        <Sidenote>
            Po co właściwie o tym wszystkim piszę? Dlatego, że w zarządzaniu kodem na VSC istnieje takie pojęcie jak
            "code review". Jest to proces sprawdzania kodu przez inną osobę, podczas którego wyłapuje się również te
            wyżej wymienione błędy.
        </Sidenote>

        <Txt className="justify">
            Rozwiązaniem powyższych problemów jest odpowiednio przeprowadzony proces code review. Wystarczy, że nauczysz
            się programować i będziesz sprawdzać każdą zmianę AI! Jest też drugi sposób: użyć innego AI do sprawdzenia
            tego poprzedniego! Co ciekawe, o ile AI potrafi popełnić sporo błędów, o tyle <HL>jeszcze lepiej te błędy
            wyłapuje, potrafiąc szybko wskazać, co należy poprawić.</HL>
        </Txt>

        <center>
            <Fig
                screen
                src="/improve-code-quality.webp"
                className="w-full"
            >
                Źródło: https://www.qodo.ai/products/qodo-merge/
            </Fig>
        </center>

        <Txt className="justify">
            Zapraszam Cię do poradnika od A do Z, który przeprowadzi Cię przez proces uruchomienia u siebie code review
            robionego przez sztuczną inteligencję.
        </Txt>

        <AiCrInstallInstructionsPart/>

        <Txt className="justify">
            Wszystko gotowe! Teraz jesteś gotowy, aby wykorzystać potęgę AI poprawiającego innego AI. Zapraszam do
            części drugiej, gotowej instrukcji wykorzystania wcześniej przygotowanego agenta code review.
        </Txt>

        <AiCrUseInstructionsPart/>

    </>
)