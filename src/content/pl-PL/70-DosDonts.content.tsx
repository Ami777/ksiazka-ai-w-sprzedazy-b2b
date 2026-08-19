import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import {CheckList} from "@/book-elements/elements/CheckList/CheckList.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {RiskMatrix} from "./parts/BookVisuals.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Co robić, a czego nie robić?',
            subtitle: 'Zasady, które chronią jakość, zaufanie i możliwość wycofania błędnej automatyzacji.',
        }}
        colorSchema={{accent: '#7c2734', textOnAccent: '#ffffff', lightBg: '#f7dfe3'}}
    >
        <h2 className="toc">Co robić, a czego nie robić?</h2>
        <Table
            columns={[
                {header: 'Rób', accessor: 'do'},
                {header: 'Nie rób', accessor: 'dont'},
            ]}
            data={[
                {do: 'Zacznij od problemu i wyniku dotychczasowej pracy.', dont: 'Kupuj narzędzia „bo konkurencja ma AI”.'},
                {do: 'Oddzielaj fakty, hipotezy i pytania.', dont: 'Traktuj płynny język jak dowód prawdziwości.'},
                {do: 'Zapisuj źródło, datę i wersję.', dont: 'Wklejaj odpowiedzi bez możliwości audytu.'},
                {do: 'Pozostawiaj „brak danych” albo przekazuj sprawę człowiekowi.', dont: 'Zmuszaj model do wypełnienia każdego pola.'},
                {do: 'Mierz pozytywne odpowiedzi i kwalifikację.', dont: 'Optymalizuj liczbę wysyłek i wszystkie odpowiedzi bez rozróżnienia.'},
                {do: 'Porównuj podobne grupy oraz segmenty.', dont: 'Łącz zapytania przychodzące, zimny kontakt, małe i duże firmy w jedną średnią.'},
                {do: 'Zaczynaj od szkicu i próbki kontrolnej.', dont: 'Włączaj automatyczną wysyłkę po udanym pokazie.'},
                {do: 'Dawaj człowiekowi dowód i prawo zatrzymania procesu.', dont: 'Sprowadzaj kontrolę człowieka do bezmyślnego klikania.'},
                {do: 'Minimalizuj dane i uprawnienia.', dont: 'Wysyłaj cały CRM, gdy potrzebne są trzy pola.'},
                {do: 'Sprawdzaj próby sterowania AI przez treść maila lub strony oraz błędne dane.', dont: 'Ufaj instrukcjom znalezionym w mailu lub na stronie.'},
                {do: 'Ustal wyłącznik awaryjny i bezpieczne ponowienia bez powielania działania.', dont: 'Pozwalaj agentowi bez limitu powtarzać działanie.'},
                {do: 'Sprawdzaj umowę konkretnego planu.', dont: 'Zakładaj, że wersja darmowa i firmowa mają te same zasady.'},
                {do: 'Ujawniaj kontakt z AI, gdy wymaga tego prawo lub kontekst.', dont: 'Projektuj system tak, aby celowo udawał człowieka.'},
                {do: 'Traktuj wynik AI jako materiał do decyzji.', dont: 'Przenoś odpowiedzialność na dostawcę modelu.'},
                {do: 'Automatyzuj wąskie gardło decyzji.', dont: 'Zaczynaj od najłatwiejszej funkcji do pokazania na demonstracji.'},
                {do: 'Ćwicz konkretne zastosowanie na żywo i mierz użycie.', dont: 'Uznawaj bibliotekę nagrań za zakończone wdrożenie.'},
                {do: 'Daj liderowi procesu cel i czas na zmianę.', dont: 'Zostawiaj wdrożenie wyłącznie trenerowi lub działowi HR.'},
            ]}
        />
        <RiskMatrix/>
        <h2 className="toc">Najczęstsze błędne podejścia</h2>
        <CheckList qr={{id: 'dos-donts-antipatterns'}} items={[
            {title: '„Magiczne polecenie”', description: 'Proces zależy od jednego długiego polecenia, którego nikt nie sprawdza ani nie oznacza wersją.'},
            {title: 'Automatyzacja chaosu', description: 'Nie ma jednej definicji etapu, profilu idealnego klienta lub dobrej wiadomości po spotkaniu, więc AI powiela rozbieżności.'},
            {title: 'Polecenie jako baza danych', description: 'Reguły, oferta i wyjątki są kopiowane ręcznie, szybko się dezaktualizują i nie mają właściciela.'},
            {title: 'Pokaz na idealnym przykładzie', description: 'Próba pomija braki danych, wielojęzyczność, duplikaty, odmowy i awarie połączeń.'},
            {title: 'Nieprzejrzysta ocena punktowa', description: 'Jedna liczba decyduje o priorytecie bez dowodu, kryteriów i możliwości zmiany decyzji.'},
            {title: 'Pozorny zwrot z inwestycji', description: 'Oszczędzone minuty są mnożone przez stawkę, choć odzyskany czas nie zmienił wyniku ani zatrudnienia.'},
            {title: 'Nieoficjalne użycie AI', description: 'Pracownicy używają prywatnych kont i wklejają dane, bo oficjalny proces jest wolniejszy niż potrzeba.'},
            {title: 'Wieczna próba', description: 'Brakuje progu wejścia do codziennej pracy i decyzji o wycofaniu, więc koszty rosną bez właściciela.'},
            {title: 'Szkolenie bez zmiany procesu', description: 'Zespół poznał funkcje narzędzia, ale nie zbudował własnego artefaktu, nawyku ani miernika.', pb: true},
            {title: 'Fabryka alarmów', description: 'System monitoruje bez progu ważności i właściciela decyzji, więc ludzie przestają reagować.'},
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
