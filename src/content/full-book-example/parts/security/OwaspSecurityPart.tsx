import {HL} from "@/book-elements/elements/Highlight/HL";
import {Img} from "@/book-elements/elements/Img/Img.tsx";
import {PB} from "@/book-elements/elements/PB/PB";
import {Txt} from "@/book-elements/elements/Text/Txt";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {Paperclip} from "lucide-react";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {AutoQr} from "@/book-elements/elements/AutoQr/AutoQr.tsx";
import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";

export const OwaspSecurityPart = () => (
    <>
        <PB/>
        <Img src="/owasp-cheatsheet.png" className="w-full mb-10"/>
        <h2 className="hidden toc">OWASP Cheatsheet</h2>

        <Txt className="justify">
            Warto wspomnieć o projekcie <HL>OWASP Cheatsheet</HL>. Jest to świetny zbiór gotowych wskazówek, jak sprawić,
            aby aplikacja była bezpieczna.
        </Txt>

        <Sidenote>
            OWASP (Open Web Application Security Project) to <HL>otwarta społeczność</HL> zajmująca się bezpieczeństwem
            aplikacji internetowych. Jej celem jest
            pomoc w tworzeniu bezpiecznego oprogramowania. OWASP działa na zasadach non-profit, a wszystkie materiały są
            dostępne za darmo.<br/><br/>

            OWASP cieszy się dużym zaufaniem, ponieważ opiera się na <HL>wiedzy i doświadczeniu ekspertów z całego
            świata</HL>. Projekty OWASP, takie jak
            OWASP Top Ten czy OWASP Cheatsheet Series, są regularnie aktualizowane i stanowią branżowy standard w
            dziedzinie
            bezpieczeństwa aplikacji webowych.<br/><br/>

            Właśnie dlatego OWASP Cheatsheet jest tak wartościowy - to <HL>zbiór praktycznych wskazówek</HL>, które
            pomogą Ci uniknąć
            najczęstszych błędów i zabezpieczyć Twoją aplikację przed atakami.
        </Sidenote>

        <Txt className="justify">
            OWASP Cheatsgeet to seria zawierająca podpowiedzi i konkretne rozwiązania dla ok. 100 różnych języków,
            technologii i frameworków! Pokażę Ci gotowe flow, które możesz wykorzystać <HL>jeżeli Twój asystent
            kodowania AI pozwala na dołączanie i rozumienie plików</HL>. Zazwyczaj widać to po ikonce załącznika <span
            className="inline-flex flex-row items-center">takiej jak <Paperclip className="mx-1"/>.</span>
        </Txt>

        <NumberedList
            items={[
                {
                    title: 'Wejdź na repozytorium OWASP Cheatsheet',
                    description: <center>
                        <AutoQr
                            id="owasp-cheatsheet"
                            url="https://github.com/OWASP/CheatSheetSeries/tree/master/cheatsheets"
                            className="w-1/3"
                        />
                    </center>
                },
                {
                    title: 'Znajdź odpowiednią technologię na liście i otwórz plik',
                    description: <Txt className="justify">Poszukaj pliku z końcówką <HL>.md</HL>.</Txt>,
                    pb: true,
                },
                {
                    title: 'Pobierz cały plik',
                    description: <>
                        <Txt className="justify">W prawym górnym rogu znajduje się ikona "Download RAW File". Kliknij ją, aby pobrać plik MD na swój komputer.</Txt>
                        <center><Img src="/github-download-raw.png" className="w-1/2"/></center>
                    </>,
                },
                {
                    title: 'Wpisz odpowiednie dane w asystencie AI',
                    description: <>
                        <Txt className="justify">
                            Przejdź do asystenta AI, dodaj jako załącznik pobrany plik i załącz odpowiedni prompt:
                        </Txt>
                        <AiPrompt qr={{id: "owasp-cheatsheet"}} prompt={`Przebadaj całą aplikację pod kątem wykrywania luk bezpieczeństwa opierając się o OWASP Cheat Sheet Series oraz OWASP Top 10. W szczególności weź pod uwagę plik, który Ci załączyłem.`}/>
                    </>,
                },
            ]}
        />
    </>
)