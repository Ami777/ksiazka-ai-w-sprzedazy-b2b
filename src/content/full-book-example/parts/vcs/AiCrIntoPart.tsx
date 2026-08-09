import {FullscreenQuote} from "@/book-elements/layout/FullscreenQuote/FullscreenQuote.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {Fig} from "@/book-elements/elements/Img/Fig.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

export const AiCrIntroPart = () => (
    <>
        <FullscreenQuote
            quote="Trust, but verify"
            author="Ronald Reagan"
            keyword="AI również!"
        />

        <h2>Kontroluj, ale ufaj: błędy bezpieczeństwa</h2>

        <Txt className="justify">
            AI popełnia błędy, również potencjalnie te związane z bezpieczeństwem. Dlaczego tak się dzieje? Chociażby
            dlatego, że często nie pytamy w ogóle o bezpieczeństwo. <HL>Niestety, jak się okazuje, nawet producenci
            asystentów AI sami często zapominają o tym, by zapytać AI o bezpieczny kod.</HL>
        </Txt>

        <center>
            <Fig
                screen
                src="/github-unsecure-prompt.avif"
                className="w-2/3"
            >
                Tak wygląda przykładowy prompt, wgrany do GitHub Copilota. Brak tu prośby o bezpieczny kod bez dziur.
                Źródło: trufflesecurity.com.
            </Fig>
        </center>


        <Txt className="justify">
            Na całe szczęście, część tych narzędzi, jak wspomniany GitHub Copilot, skanuje mimo wszystko, czy kod, który
            podaje, nie ma potencjalnych problemów związanych z bezpieczeństwem.
        </Txt>

        <PB/>

        <center>
            <Fig
                screen
                src="/github-secure.avif"
                className="w-2/3"
            >
                Jednak jest - mały przycisk na dole, informujący o potencjalnym problemie. Źródło: trufflesecurity.com.
            </Fig>
        </center>

        <Txt className="justify">
            Umówmy się jednak: kto to zauważy? Drugą sprawą jest to, że nie każde narzędzie dba o bezpieczeństwo naszego
            kodu w równie dużym stopniu. A to tylko jedna z wielu rzeczy, które AI może zrobić źle. Co jeszcze możemy
            spotkać w kodzie generowanym przez AI?
        </Txt>

        <PB/>

        <NumberedList
            items={[
                {
                    title: 'Kod z błędami logicznymi',
                    description: 'Mimo że nie brzmią one tak strasznie jak błędy bezpieczeństwa, to jednak nie chcemy, aby to, co zrobimy, po prostu nagle przestało działać, bo czegoś nie przewidzieliśmy, promptując AI.',
                },
                {
                    title: 'Nieoptymalne rozwiązania',
                    description: 'Nawet jeżeli wszystko działa jak powinno, a bezpieczeństwo jest na najwyższym możliwym poziomie, możemy natrafić na nieoptymalne rozwiązania. To może spowodować wzrost ceny serwerów dla naszej aplikacji lub jej zatykanie się w przyszłości.',
                },
                {
                    title: 'Brzydki, niskiej jakości kod i nieodpowiednia architektura',
                    description: 'To, że coś zadziała, jest dopiero pierwszym poziomem w pisaniu oprogramowania. Potem powinno być napisane dobrze. Po co? Aby mógł to rozwijać - człowiek, AI, to nie ma większego znaczenia. Jeżeli na początku kod będzie śmieciowy, to bardzo szybko możemy na przykład zrobić zbyt duże pliki, których AI nie będzie w stanie przyjąć.',
                },
                {
                    title: 'Powtórzony kod',
                    description: 'Bu! Przestraszony? Nie? Powtórzenia w kodzie to coś, co zdecydowanie nie mrozi krwi w żyłach. A powinno. Duża ilość powtórzeń sprawia, że jeżeli chcesz potem cokolwiek zaktualizować, zmienić lub spiwotować swój pomysł, możesz "zyskać" wielokrotnie więcej pracy i dodatkowe błędy.',
                },
            ]}
        />
    </>
)