import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import {CheckList} from "@/book-elements/elements/CheckList/CheckList.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {RiskMatrix} from "./parts/BookVisuals.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Rób i nie rób',
            subtitle: 'Zasady, które chronią jakość, zaufanie i możliwość wycofania błędnej automatyzacji.',
        }}
        colorSchema={{accent: '#7c2734', textOnAccent: '#ffffff', lightBg: '#f7dfe3'}}
    >
        <h2 className="toc">Rób / nie rób</h2>
        <Table
            columns={[
                {header: 'Rób', accessor: 'do'},
                {header: 'Nie rób', accessor: 'dont'},
            ]}
            data={[
                {do: 'Zacznij od problemu i baseline’u.', dont: 'Kupuj narzędzia „bo konkurencja ma AI”.'},
                {do: 'Oddzielaj fakty, hipotezy i pytania.', dont: 'Traktuj płynny język jak dowód prawdziwości.'},
                {do: 'Zapisuj źródło, datę i wersję.', dont: 'Wklejaj odpowiedzi bez możliwości audytu.'},
                {do: 'Projektuj brak danych jako null lub eskalację.', dont: 'Zmuszaj model do wypełnienia każdego pola.'},
                {do: 'Mierz positive reply i kwalifikację.', dont: 'Optymalizuj liczbę wysyłek i surowy response rate.'},
                {do: 'Porównuj kohorty oraz segmenty.', dont: 'Łącz inbound, outbound, SMB i enterprise w jedną średnią.'},
                {do: 'Zaczynaj od szkicu i próbki kontrolnej.', dont: 'Włączaj automatyczną wysyłkę po udanym demo.'},
                {do: 'Dawaj człowiekowi dowód i prawo zatrzymania procesu.', dont: 'Sprowadzaj kontrolę człowieka do bezmyślnego klikania.'},
                {do: 'Minimalizuj dane i uprawnienia.', dont: 'Wysyłaj cały CRM, gdy potrzebne są trzy pola.'},
                {do: 'Testuj prompt injection i błędne wejścia.', dont: 'Ufaj instrukcjom znalezionym w mailu lub na stronie.'},
                {do: 'Ustal wyłącznik awaryjny, ponowienia i idempotencję.', dont: 'Pozwalaj agentowi bez limitu powtarzać akcję.'},
                {do: 'Sprawdzaj umowę konkretnego planu.', dont: 'Zakładaj, że wersja darmowa i enterprise mają te same zasady.'},
                {do: 'Ujawniaj kontakt z AI, gdy wymaga tego prawo lub kontekst.', dont: 'Projektuj system tak, aby celowo udawał człowieka.'},
                {do: 'Traktuj wynik AI jako materiał do decyzji.', dont: 'Przenoś odpowiedzialność na dostawcę modelu.'},
                {do: 'Automatyzuj wąskie gardło decyzji.', dont: 'Zaczynaj od najłatwiejszej funkcji do pokazania na demo.'},
                {do: 'Ćwicz use case na żywo i mierz użycie.', dont: 'Uznawaj bibliotekę nagrań za zakończone wdrożenie.'},
                {do: 'Daj liderowi procesu cel i czas na zmianę.', dont: 'Zostawiaj wdrożenie wyłącznie trenerowi lub działowi HR.'},
            ]}
        />
        <RiskMatrix/>
        <h2 className="toc">Najczęstsze antywzorce</h2>
        <CheckList qr={{id: 'dos-donts-antipatterns'}} items={[
            {title: '„Magiczny prompt”', description: 'Proces zależy od jednego długiego polecenia, którego nikt nie testuje ani nie wersjonuje.'},
            {title: 'Automatyzacja chaosu', description: 'Nie ma jednej definicji etapu, ICP lub dobrego follow-upu, więc AI skaluje rozbieżności.'},
            {title: 'Prompt jako baza danych', description: 'Reguły, oferta i wyjątki są kopiowane ręcznie, szybko się dezaktualizują i nie mają właściciela.'},
            {title: 'Demo na idealnym przykładzie', description: 'Pilot pomija braki danych, wielojęzyczność, duplikaty, odmowy i awarie integracji.'},
            {title: 'Czarny scoring', description: 'Jedna liczba decyduje o priorytecie bez dowodu, kryteriów i możliwości odwołania.'},
            {title: 'Vanity ROI', description: 'Oszczędzone minuty są mnożone przez stawkę, choć odzyskany czas nie zmienił wyniku ani zatrudnienia.'},
            {title: 'Shadow AI', description: 'Pracownicy używają prywatnych kont i wklejają dane, bo oficjalny proces jest wolniejszy niż potrzeba.'},
            {title: 'Wieczny pilot', description: 'Brakuje progu wejścia do produkcji i decyzji o wycofaniu, więc koszty rosną bez właściciela.'},
            {title: 'Szkolenie bez zmiany procesu', description: 'Zespół poznał funkcje narzędzia, ale nie zbudował własnego artefaktu, nawyku ani miernika.', pb: true},
            {title: 'Fabryka alertów', description: 'Monitoring działa bez progu ważności i właściciela decyzji, więc ludzie przestają reagować.'},
        ]}/>
        <h2 className="toc">Czerwone linie</h2>
        <Txt className="justify">
            Nie pozwalaj systemowi samodzielnie składać niestandardowych zobowiązań, zmieniać ceny poza regułami,
            wysyłać komunikacji bez zgodności kanału, pozyskiwać danych z niedozwolonych źródeł ani podejmować decyzji
            o istotnym wpływie na człowieka bez analizy prawnej i proceduralnej. Nie używaj rozpoznawania emocji do
            oceny handlowców. Nie generuj syntetycznych referencji, klientów, logotypów lub twarzy sugerujących zgodę.
        </Txt>
        <Txt className="justify">
            Gdy wynik jest niewiarygodny, bezpieczna reakcja brzmi: „nie wiem”, „potrzebuję danych” albo „przekazuję do
            człowieka”. <HL>Odmowa jest funkcją jakości, nie porażką systemu</HL>.
        </Txt>
    </Chapter>
)

export default Content;
