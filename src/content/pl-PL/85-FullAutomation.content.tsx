import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {CheckList} from "@/book-elements/elements/CheckList/CheckList.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";
import {AutonomousAcquisitionFlow} from "./parts/BookVisuals.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Pełna automatyzacja pozyskiwania klientów B2B',
            subtitle: 'Jak połączyć analizę, kontakt, dialog i oczekiwany wynik na przykładzie GigaSell.AI.',
            titleClassName: 'text-5xl! leading-tight',
        }}
        colorSchema={{accent: '#075e54', textOnAccent: '#ffffff', lightBg: '#dcf5ef'}}
    >
        <Sidenote>
            <strong>Ważne:</strong> GigaSell.AI jest oprogramowaniem wydawcy książki, dlatego nie traktuj tego rozdziału
            jak niezależnej recenzji produktu. To konkretny przykład architektury pełnego procesu; jego możliwości i
            zabezpieczenia zawsze zweryfikuj w aktualnej dokumentacji i umowie oraz podczas małej próby.
        </Sidenote>

        <h2 className="toc">„Pełna” nie znaczy „bez człowieka”</h2>
        <Txt className="justify">
            W marketingu pełna automatyzacja bywa przedstawiana jako cyfrowy handlowiec, który sam znajduje firmy,
            pisze wiadomości i zamyka sprzedaż. W praktyce bezpieczniejsza definicja brzmi: <HL>system sam prowadzi
            powtarzalny, politykami ograniczony przepływ od zatwierdzonego celu do zdefiniowanej konwersji, a człowiek
            projektuje reguły, zatwierdza ryzykowne decyzje i przejmuje relację w odpowiednim momencie</HL>.
        </Txt>
        <Txt className="justify">
            Automatyzacja nie usuwa pracy handlowej; przesuwa ją z ręcznego wyszukiwania, przepisywania i pilnowania
            terminów w stronę diagnozy, rozmowy, negocjacji, budowania zaufania i obsługi wyjątków. Salesforce w
            raporcie z 2023 r. szacował, że sprzedawcy przeznaczali na faktyczną sprzedaż 28% tygodnia. To nie oznacza,
            że pozostałe zadania można bezpiecznie oddać agentowi, ale dobrze pokazuje skalę tarcia administracyjnego.
        </Txt>

        <h2 className="toc">Dlaczego liczy się cały przepływ</h2>
        <Txt className="justify">
            Osobny generator tekstu może skrócić pisanie, lecz nie naprawi złej listy, braku wiedzy, opóźnionej reakcji
            ani zgubionej wiadomości po spotkaniu. W badaniu InsideSales z 2021 r. na ponad 55 mln aktywności i 5,7 mln
            zapytań przychodzących konwersja była osiem razy wyższa przy pierwszej próbie kontaktu w ciągu pięciu minut niż przy
            próbach podejmowanych od piątej minuty do 24 godzin od zapytania. Tej liczby nie należy przenosić na zimny kontakt. Przy zapytaniach przychodzących pokazuje ona, że
            liczą się zarówno jakość, jak i czas reakcji.
        </Txt>
        <Txt className="justify">
            Z kolei McKinsey opisał w 2025 r. anonimową firmę przemysłową, która po połączeniu ponad dziesięciu źródeł,
            priorytetyzacji szans i wygenerowaniu propozycji wartości uzyskała 40% wyższą konwersję oraz 30% szybszą
            obsługę potencjalnych klientów. To studium przypadku firmy doradczej, nie uniwersalny punkt odniesienia. Wynik pojawił
            się po połączeniu danych, decyzji i działania, a nie po dodaniu samego interfejsu czatu.
        </Txt>
        <AutonomousAcquisitionFlow/>

        <h2 className="toc">Osiem warstw systemu od kontaktu do konwersji</h2>
        <Table
            columns={[
                {header: 'Warstwa', accessor: 'layer'},
                {header: 'Co musi być zdefiniowane', accessor: 'definition'},
            ]}
            data={[
                {layer: '1. Cel kampanii', definition: 'Jedna końcowa konwersja i zakaz samodzielnej zmiany celu przez agenta.'},
                {layer: '2. Profil idealnego klienta i wykluczenia', definition: 'Kryteria dopasowania i braku dopasowania, lista wykluczeń, dozwolone źródła i wynik „brak dopasowania”.'},
                {layer: '3. Odkrycie', definition: 'Karta dowodów oddzielająca fakt, wniosek i niepewność.'},
                {layer: '4. Wiedza', definition: 'Wersjonowane produkty, przykłady, ceny, ograniczenia i zakazane obietnice.'},
                {layer: '5. Kontakt', definition: 'Kanał, kolejność, moment i treść wynikające z prawa, sygnału i segmentu.'},
                {layer: '6. Dialog i pamięć', definition: 'Klasyfikacja intencji, odpowiedzi z wiedzy, kontekst, limit czasu i liczba prób.'},
                {layer: '7. Oczekiwany wynik', definition: 'Próg gotowości oraz komplet historii, dowodów, obiekcji i następnego kroku.'},
                {layer: '8. Nadzór', definition: 'Dzienniki, wersje, próbki jakości, limity, rezygnacje, alarmy i wyłącznik awaryjny.'},
            ]}
        />

        <h2 className="toc">Granica odpowiedzialności</h2>
        <Table
            columns={[
                {header: 'System może wykonywać', accessor: 'system'},
                {header: 'Człowiek powinien zachować', accessor: 'human'},
                {header: 'Warunek', accessor: 'condition'},
            ]}
            data={[
                {system: 'Wyszukiwanie i porządkowanie publicznych sygnałów', human: 'Zatwierdzenie źródeł, profilu klienta i wykluczeń', condition: 'Pochodzenie i data przy każdym fakcie'},
                {system: 'Proponowanie segmentu i kąta rozmowy', human: 'Odpowiedzialność za strategię i obietnicę', condition: 'Hipoteza jest widoczna jako hipoteza'},
                {system: 'Tworzenie oraz planowanie komunikacji', human: 'Decyzja o legalności kanału i uruchomieniu', condition: 'Zgody, limity, rezygnacje z kontaktu i audyt'},
                {system: 'Odpowiedzi na typowe pytania z bazy wiedzy', human: 'Wyjątki, negocjacje i zobowiązania', condition: 'Cytowane źródło i próg eskalacji'},
                {system: 'Klasyfikacja intencji i następny krok', human: 'Rozstrzygnięcie niejednoznacznego dopasowania', condition: 'Dowód, poziom pewności i możliwość zmiany decyzji'},
                {system: 'Logowanie oraz aktualizacja zatwierdzonych pól', human: 'Właścicielstwo relacji i jakości CRM', condition: 'Zmiana widoczna przed nadpisaniem'},
            ]}
        />

        <h2 className="toc">GigaSell.AI jako przykład implementacji</h2>
        <Txt className="justify">
            GigaSell.AI łączy wyszukiwanie potencjalnych firm, wzbogacanie wiedzy o kontach, przygotowanie dopasowanej
            komunikacji, wieloetapowe ponawianie kontaktu, odpowiedzi z wiedzy o produkcie i przekazanie kontaktu po osiągnięciu
            ustalonego celu. Niezależnie od wybranej platformy sprawdź trzy decyzje projektowe.
        </Txt>
        <NumberedList items={[
            {title: 'Najpierw próbka i dopasowanie', description: <>Przed kampanią zespół może pokazać przykładowe firmy i komunikację. Demonstracja nie powinna wysyłać wiadomości; służy zatwierdzeniu kierunku.</>},
            {title: 'Konwersja jest konfigurowalna', description: <>Celem nie zawsze jest spotkanie. Może nim być dalsza kwalifikacja, konkretna odpowiedź, zakup albo przekazanie poprawnych danych do CRM.</>},
            {title: 'Relacja ma stan i przyszłość', description: <>Brak gotowości dziś nie musi oznaczać serii mechanicznych przypomnień. System przechowuje kontekst i może wrócić w określonym momencie lub po sygnale.</>},
        ]}/>
        <Sidenote>
            Nie kupuj pełnej automatyzacji na podstawie slajdu z prognozą lub wynikiem bez metodologii. Aktualne funkcje,
            kanały, integracje, warunki prawne i zabezpieczenia zweryfikuj w konkretnym wdrożeniu oraz umowie. Poproś o
            pokazanie dziennika zdarzeń, uprawnień, procedury usuwania danych, scenariusza awarii i wyników porównywalnej próby.
        </Sidenote>

        <h2 className="toc">Kiedy taki model nie pasuje</h2>
        <Table
            avoidBreak
            columns={[
                {header: 'Sytuacja', accessor: 'situation'},
                {header: 'Dlaczego to ryzyko', accessor: 'risk'},
                {header: 'Lepszy pierwszy krok', accessor: 'step'},
            ]}
            data={[
                {situation: 'Brak jednoznacznego profilu idealnego klienta i propozycji wartości', risk: 'Agent powiela przypadkową listę i ogólny przekaz', step: 'Ręczna analiza oraz 10–20 rozmów'},
                {situation: 'Kilka bardzo dużych firm rocznie', risk: 'Relacja i praca zespołu obsługującego firmę dominują nad liczbą kontaktów', step: 'Asystent analizy i planowania pracy z firmą'},
                {situation: 'Oferta zmienia się przy każdym kliencie', risk: 'Baza wiedzy nie definiuje bezpiecznych zobowiązań', step: 'Asystent discovery i szkic oferty'},
                {situation: 'Brak zgody na kanał lub niejasna podstawa', risk: 'Skala zwiększa skutek naruszenia', step: 'Analiza prawna oraz proces pozyskiwania zgód'},
                {situation: 'CRM i dane są niespójne', risk: 'Automatyzacja powiela duplikaty i błędne tożsamości', step: 'Porządek danych, reguły łączenia i przekazywania rekordów'},
                {situation: 'Zespół nie ma właściciela wyjątków', risk: 'Kontrola człowieka staje się martwą kolejką', step: 'Ustalony czas reakcji, dyżur, limity i wyłącznik awaryjny'},
            ]}
        />

        <PB/>
        <h2 className="toc">Uruchamiaj autonomię etapami</h2>
        <NumberedList items={[
            {title: 'Tryb obserwacji', description: <>System analizuje historyczne przypadki i nie wykonuje akcji. Porównujesz wynik z decyzjami zespołu.</>},
            {title: 'Tryb sugestii', description: <>AI tworzy karty kont, wiadomości i następne kroki, ale człowiek wszystko zatwierdza.</>, pb: true},
            {title: 'Tryb ograniczonego działania', description: <>Automatycznie przechodzą tylko sprawdzone grupy przypadków niskiego ryzyka, z limitami i opóźnieniem umożliwiającym zatrzymanie.</>},
            {title: 'Tryb zarządzania wyjątkami', description: <>Człowiek nadzoruje raport, próbkę oraz przypadki przekraczające progi. Każda nowa grupa zaczyna ponownie od sugestii.</>},
        ]}/>
        <CheckList qr={{id: 'automation-readiness'}} items={[
            {title: 'Cel i punkt odniesienia', description: 'Jeden oczekiwany wynik, obecny wynik, koszt i czas procesu.'},
            {title: 'Profil klienta i wykluczenia', description: 'Kryteria dopasowania i braku dopasowania, dozwolone źródła oraz lista wykluczeń.'},
            {title: 'Prawo kanału', description: 'Udokumentowana analiza odbiorcy, zgody, treści, kanału i rezygnacji z kontaktu.'},
            {title: 'Wersjonowana wiedza', description: 'Oferta, ceny, dowody, zakazy i właściciele dokumentów.'},
            {title: 'Przypadki graniczne', description: 'Brak danych, konflikt, duplikat, zły odbiorca, skarga i awaria.'},
            {title: 'Przekazanie człowiekowi', description: 'Próg gotowości, komplet przekazania, właściciel i czas reakcji.'},
            {title: 'Mierniki i granice bezpieczeństwa', description: 'Jakość, czas, lejek, koszt, skargi, błędy i porównywalna grupa.', pb: true},
            {title: 'Wyłącznik awaryjny', description: 'Jedna osoba może zatrzymać wysyłkę, kolejkę i kolejne akcje.'},
        ]}/>

        <Txt className="justify">
            Pełnej automatyzacji nie oceniaj pytaniem „ile osób zastąpi?”. Sprawdź, czy system szybciej rozpoznaje
            właściwy moment, prowadzi spójny dialog, zatrzymuje się przy niepewności i przekazuje handlowcowi lepiej
            przygotowaną relację. Jeśli nie potrafisz tego pokazać na porównywalnej grupie, masz efektowny pokaz, ale
            jeszcze niedziałający system pozyskiwania klientów.
        </Txt>
    </Chapter>
)

export default Content;
