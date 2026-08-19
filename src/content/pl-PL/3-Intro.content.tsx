import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {FullscreenQuote} from "@/book-elements/layout/FullscreenQuote/FullscreenQuote.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {AdoptionBars, WorkflowLoop} from "./parts/BookVisuals.tsx";
import {Fig} from "@/book-elements/elements/Img/Fig.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

const Content = () => (
    <Chapter>
        <FullscreenQuote
            quote="AI nie naprawia procesu sprzedaży. Najpierw ujawnia jego jakość, a potem powiela ją na większą skalę."
            keyword="Najpierw proces"
        />
        <h1 className="toc">Zanim wybierzesz narzędzie</h1>
        <Txt className="justify">
            O AI w sprzedaży mówi się zwykle na dwa sposoby. Według pierwszej opowieści wystarczy podłączyć model do
            CRM, a cyfrowy handlowiec sam znajdzie klientów i dowiezie wynik. Według drugiej AI produkuje tylko
            przeciętne maile i więcej spamu. Obie pomijają sedno. <HL>Wartość powstaje nie w modelu, lecz w dobrze
            zaprojektowanym sposobie pracy</HL>.
        </Txt>
        <Txt className="justify">
            Narzędzia AI weszły już do codziennej pracy. Nie znaczy to, że firmy potrafią nimi zarządzać. W badaniu
            McKinsey B2B Pulse z 2024 r. tylko 21% liderów komercyjnych deklarowało pełne
            wdrożenie generatywnej AI w kupowaniu i sprzedaży B2B, a 22% prowadziło próby wybranych zastosowań. Z kolei
            Stanford AI Index 2026 pokazuje 88% organizacji używających AI w co najmniej jednym miejscu, lecz wdrożenia
            agentów w poszczególnych funkcjach pozostawały zwykle jednocyfrowe. <HL>Samo używanie narzędzia nie
            oznacza jeszcze dojrzałości operacyjnej</HL>.
        </Txt>
        <AdoptionBars/>
        <Fig src="/editorial-discovery-meeting.png" screen>
            Dobra praca z AI zaczyna się od wspólnego rozumienia decyzji, danych i odpowiedzialności.
        </Fig>
        <h2 className="toc">Co ta publikacja pomoże Ci zrobić</h2>
        <Txt className="justify">
            Zaczniemy od decyzji, nie od aplikacji. Potem przejdziemy przez strategię, mierniki i gotowe procesy, które
            możesz przenieść do własnego zespołu. Każdy z nich ma właściciela, dane wejściowe, reguły, bramkę jakości
            i mierzalny wynik. Dane rynkowe oraz doświadczenia praktyków dostaniesz razem z kontekstem potrzebnym do
            odróżnienia obiecującego sygnału od obietnicy bez pokrycia.
        </Txt>
        <WorkflowLoop/>
        <Sidenote>
            <strong>Co oznaczają podstawowe pojęcia?</strong> AI, czyli sztuczna inteligencja, to w tej książce wspólna
            nazwa programów, które tworzą tekst, porządkują informacje, wyszukują, oceniają albo podpowiadają kolejne
            działanie. Model AI jest silnikiem rozpoznającym wzorce w danych. Agent AI to program, który korzysta z
            modelu i narzędzi, aby wykonać kilka kroków po kolei. Nadal nie jest pracownikiem. Nie ma ludzkiego osądu
            ani odpowiedzialności. CRM to firmowy system, w którym zespół zapisuje kontakty, rozmowy i szanse sprzedaży.
        </Sidenote>
        <PB/>
        <h2 className="toc">Jak czytać dane i studia przypadków</h2>
        <Txt className="justify">
            Liczby z ankiet opisują deklaracje respondentów. Studium przypadku dostawcy pokazuje, co zdarzyło się w konkretnej
            firmie, zwykle bez grupy kontrolnej. Doświadczenie autora daje wartościową hipotezę i szczegół procesu, ale
            nie jest dowodem, że ten sam wynik powtórzy się u Ciebie. Dlatego przy każdym ważnym przykładzie pytaj:
            jaki był punkt odniesienia, mianownik, okres, koszt oraz alternatywne wyjaśnienie zmiany?
        </Txt>
        <Txt className="justify">
            Nie chodzi o zachwyt nad liczbą wygenerowanych wiadomości. Liczą się trafne rozmowy, szybsze i lepsze
            decyzje, rzetelniejszy CRM, mniej pracy administracyjnej oraz kontrolowane ryzyko.
            Jeżeli AI poprawia jeden miernik kosztem zaufania klienta, zgodności z prawem albo jakości szans sprzedaży, wynik
            jest pozorny.
        </Txt>
    </Chapter>
)

export default Content;
