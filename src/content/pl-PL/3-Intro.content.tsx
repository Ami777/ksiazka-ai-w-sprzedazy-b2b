import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {FullscreenQuote} from "@/book-elements/layout/FullscreenQuote/FullscreenQuote.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {AdoptionBars, WorkflowLoop} from "./parts/BookVisuals.tsx";
import {Fig} from "@/book-elements/elements/Img/Fig.tsx";

const Content = () => (
    <Chapter>
        <FullscreenQuote
            quote="AI nie naprawia procesu sprzedaży. Najpierw ujawnia jego jakość, a potem ją skaluje."
            keyword="Najpierw proces"
        />
        <h1 className="toc">Zanim wybierzesz narzędzie</h1>
        <Txt className="justify">
            Wokół AI w sprzedaży narosły dwie skrajne opowieści. W pierwszej wystarczy podłączyć model do CRM, aby
            cyfrowy handlowiec sam znalazł klientów i dowiózł wynik. W drugiej AI jest tylko generatorem przeciętnych
            maili, który zwiększy wolumen spamu. Obie opowieści pomijają to, co najważniejsze: <HL>wartość nie powstaje
            w modelu, lecz w przeprojektowanym sposobie pracy</HL>.
        </Txt>
        <Txt className="justify">
            Badania pokazują, że narzędzia weszły już do codziennego warsztatu. To jednak nie znaczy, że firmy umieją
            nimi zarządzać. W badaniu McKinsey B2B Pulse z 2024 r. tylko 21% liderów komercyjnych deklarowało pełne
            wdrożenie generatywnej AI w kupowaniu i sprzedaży B2B, a 22% — pilotaże wybranych zastosowań. Z kolei
            Stanford AI Index 2026 pokazuje 88% organizacji używających AI w co najmniej jednym miejscu, lecz wdrożenia
            agentów w poszczególnych funkcjach pozostawały zwykle jednocyfrowe. <HL>Adopcja narzędzia i dojrzałość
            operacyjna to dwie różne rzeczy</HL>.
        </Txt>
        <AdoptionBars/>
        <Fig src="/editorial-discovery-meeting.png" screen>
            Dobra praca z AI zaczyna się od wspólnego rozumienia decyzji, danych i odpowiedzialności.
        </Fig>
        <h2 className="toc">Co ta publikacja pomoże Ci zrobić</h2>
        <Txt className="justify">
            Zaczniemy od decyzji, nie od aplikacji. Potem przejdziemy przez strategię, KPI i gotowe workflowy, które
            możesz przenieść do własnego zespołu. Każdy proces ma właściciela, wejście, reguły, bramkę jakości i
            mierzalny rezultat. Dostaniesz również dane rynkowe i doświadczenia praktyków — wraz z kontekstem, który
            pozwala odróżnić obiecujący sygnał od gwarancji bez pokrycia.
        </Txt>
        <WorkflowLoop/>
        <Sidenote>
            W kolejnych rozdziałach „AI” oznacza zarówno modele generatywne, jak i rozwiązania klasyfikujące, wyszukujące,
            rekomendujące lub automatyzujące pracę. „Agent” oznacza system, który potrafi planować i wykonywać kolejne
            działania z użyciem narzędzi — nie cyfrowego pracownika posiadającego osąd i odpowiedzialność człowieka.
        </Sidenote>
        <h2 className="toc">Jak czytać dane i case studies</h2>
        <Txt className="justify">
            Liczby z ankiet opisują deklaracje respondentów. Case study dostawcy pokazuje, co zdarzyło się w konkretnej
            firmie, zwykle bez grupy kontrolnej. Doświadczenie autora daje wartościową hipotezę i szczegół procesu, ale
            nie jest dowodem, że ten sam wynik powtórzy się u Ciebie. Dlatego przy każdym ważnym przykładzie pytaj:
            jaki był punkt odniesienia, mianownik, okres, koszt oraz alternatywne wyjaśnienie zmiany?
        </Txt>
        <Txt className="justify">
            Naszym celem nie jest zachwyt nad liczbą wygenerowanych wiadomości. Celem jest więcej trafnych rozmów,
            szybsze i lepsze decyzje, rzetelniejszy CRM, krótszy czas pracy administracyjnej oraz kontrolowane ryzyko.
            Jeżeli AI poprawia jedną metrykę kosztem zaufania klienta, zgodności z prawem albo jakości pipeline’u, wynik
            jest pozorny.
        </Txt>
    </Chapter>
)

export default Content;
