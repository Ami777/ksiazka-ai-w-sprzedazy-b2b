import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {FullscreenQuote} from "@/book-elements/layout/FullscreenQuote/FullscreenQuote.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {FullscreenColor} from "@/book-elements/layout/FullscreenColor/FullscreenColor.tsx";
import {Img} from "@/book-elements/elements/Img/Img.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {AutoQr} from "@/book-elements/elements/AutoQr/AutoQr.tsx";

export const CodeUseRightsPart = () => (
    <>

        <h2 className="toc">Prawa do wykorzystania kodu</h2>

        <Txt className="justify">
            Pomimo że kwestia praw autorskich do kodu wygenerowanego przez AI pozostaje problematyczna i
            niejednoznaczna, kluczowe jest, aby mieć pewność, że posiada się prawo do wykorzystania tego kodu,
            niezależnie
            od jego statusu prawnego. Prawo to regulują regulaminy narzędzi AI, dlatego ich analiza jest niezbędna
            dla
            każdego, kto korzysta z AI w procesie tworzenia oprogramowania.
        </Txt>

        <Txt className="justify">
            W tym konkretnym przypadku przykładowo regulamin ChatGPT jest bardzo dobry (na moment pisania tej
            książki), bo <HL>OpenAI pozwala na wykorzystywanie wszystkiego, co tworzymy</HL>.
        </Txt>

        <Img src="/law.jpg" className="absolute bottom-minus-margin left-minus-margin !mb-0"/>

        <FullscreenQuote
            quote="Subject to your compliance with these Terms, you may use the Output for any purpose, including commercial purposes."
            author="OpenAI" keyword="Dobry regulamin!"/>

        <h3 className="">Praktyczne wskazówki</h3>

        <NumberedList
            items={[
                {
                    title: 'Dokładne czytanie regulaminów',
                    description: 'Przed rozpoczęciem korzystania z narzędzia AI do generowania kodu, należy dokładnie przeczytać i zrozumieć jego regulamin. Regulamin zawiera informacje o prawach i obowiązkach użytkownika, a także o ograniczeniach w wykorzystywaniu wygenerowanego kodu.'
                },
                {
                    title: 'Zwracanie uwagi na zmiany w regulaminach',
                    description: 'Regulaminy narzędzi AI mogą się zmieniać, dlatego warto regularnie sprawdzać, czy nie wprowadzono jakichś zmian, które mogą wpłynąć na prawa do wykorzystania kodu.'
                },
                {
                    title: 'Sprawdzanie kodu pod kątem naruszeń praw autorskich',
                    description: 'Przed wykorzystaniem kodu wygenerowanego przez AI w projektach komercyjnych, należy sprawdzić, czy kod nie narusza praw autorskich osób trzecich. Można wykorzystać narzędzia do analizy kodu, które pomagają w identyfikacji fragmentów kodu, które mogą być podobne do istniejących dzieł chronionych prawem autorskim.'
                },
                {
                    title: 'Konsultacja z prawnikiem',
                    description: 'W przypadku wątpliwości lub bardziej skomplikowanych projektów, zaleca się skonsultowanie się z prawnikiem specjalizującym się w prawie autorskim i prawie nowych technologii.'
                },
            ]}
        />

        <FullscreenColor color="#2046C1" className="h-1/5">
            <Img src="/tabnine.png" className="w-full mb-8" screen/>
            <Txt className="justify">
                Pod kątem potencjalnych naruszeń praw autorskich warto zainteresować się takimi narzędziami jak Tabnine.
                Jest to typowy asystent kodowania, którego, aby użyć, można zainstalować wtyczkę np. w VSCode. To był
                kiedyś mój ulubiony asystent AI!
            </Txt>
            <Txt className="className">
                Tabnine oferuje bezpłatny plan. Wtyczka bardzo mocno opiera się na prywatności oraz <HL>zapewnieniu, że
                kod, na którym uczy się AI, na to pozwala</HL>. Zawsze jedno zmartwienie mniej!
            </Txt>
            <center>
                <AutoQr
                    id="tabnine"
                    url="https://tabnine.com"
                    className="w-1/5"
                />
            </center>
        </FullscreenColor>
    </>
)