import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {CheckList} from "@/book-elements/elements/CheckList/CheckList.tsx";
import {AutonomousAcquisitionFlow} from "./parts/BookVisuals.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Pełna automatyzacja pozyskiwania klientów B2B',
            subtitle: 'Jak połączyć research, kontakt, dialog i konwersję — na przykładzie GigaSell.AI.',
            titleClassName: 'text-5xl! leading-tight',
        }}
        colorSchema={{accent: '#075e54', textOnAccent: '#ffffff', lightBg: '#dcf5ef'}}
    >
        <Sidenote>
            <strong>Jawna informacja o powiązaniu.</strong> GigaSell.AI jest oprogramowaniem wydawcy tej publikacji.
            Powstało po to, aby AI wspierała zespoły handlowe w problemach opisanych na wcześniejszych stronach.
            Dlatego ten rozdział nie jest niezależną recenzją produktu. Używamy go jako konkretnego przykładu
            architektury, a deklaracje z materiałów firmy wyraźnie oddzielamy od zewnętrznych badań i wyników klienta.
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
            ani zgubionego follow-upu. W badaniu InsideSales z 2021 r. na ponad 55 mln aktywności i 5,7 mln leadów
            inbound konwersja była osiem razy wyższa przy pierwszej próbie kontaktu w ciągu pięciu minut niż później,
            do 24 godzin. Liczby nie należy przenosić na cold outbound, ale zasada jest uniwersalna: wartość powstaje na
            styku jakości i czasu reakcji.
        </Txt>
        <Txt className="justify">
            Z kolei McKinsey opisał w 2025 r. anonimową firmę przemysłową, która po połączeniu ponad dziesięciu źródeł,
            priorytetyzacji szans i generowania propozycji wartości uzyskała 40% wyższą konwersję oraz 30% szybszą
            realizację leadów. To case study firmy doradczej, nie uniwersalny benchmark, ale pokazuje ważną zależność:
            rezultat pojawił się po spięciu danych, decyzji i działania, a nie po dodaniu samego interfejsu czatu.
        </Txt>
        <AutonomousAcquisitionFlow/>

        <h2 className="toc">Osiem warstw systemu od kontaktu do konwersji</h2>
        <NumberedList items={[
            {title: 'Cel kampanii', description: <>Zdefiniuj jedną końcową konwersję: rozmowę, dodatkową kwalifikację, zakup albo poprawny zapis w CRM. Agent nie powinien sam przesuwać celu.</>},
            {title: 'ICP i polityka wykluczeń', description: <>Opisz nie tylko kogo szukać, ale także kogo nie kontaktować, jakie źródła są dozwolone i kiedy wynik ma być „brak dopasowania”.</>},
            {title: 'Odkrycie i enrichment', description: <>System wyszukuje konta, czyta publiczne informacje i buduje kartę dowodów. Fakt, wniosek i niepewność pozostają osobnymi polami.</>},
            {title: 'Wiedza o ofercie', description: <>Zatwierdzone produkty, przypadki użycia, FAQ, ceny, ograniczenia i zakazane obietnice tworzą wersjonowaną bazę wiedzy.</>},
            {title: 'Strategia kontaktu', description: <>Kanał, kolejność, timing i treść wynikają z prawa, sygnału i segmentu. Personalizacja dotyczy sytuacji biznesowej, nie prywatnych ciekawostek.</>},
            {title: 'Dialog i pamięć', description: <>Agent klasyfikuje intencję, odpowiada z wiedzy, zadaje pytania i planuje powrót w kontekście wcześniejszych ustaleń. Każdy stan ma limit czasu i liczbę prób.</>},
            {title: 'Konwersja i hand-off', description: <>Po osiągnięciu progu gotowości system wykonuje uzgodnioną akcję i przekazuje człowiekowi historię, dowody, obiekcje oraz następny krok.</>},
            {title: 'Nadzór', description: <>Logi, wersje, próbki jakości, limity wolumenu, opt-out, alerty i kill switch obejmują cały przepływ, nie tylko model.</>},
        ]}/>

        <h2 className="toc">Granica odpowiedzialności</h2>
        <Table
            columns={[
                {header: 'System może wykonywać', accessor: 'system'},
                {header: 'Człowiek powinien zachować', accessor: 'human'},
                {header: 'Warunek', accessor: 'condition'},
            ]}
            data={[
                {system: 'Wyszukiwanie i porządkowanie publicznych sygnałów', human: 'Zatwierdzenie źródeł, ICP i wykluczeń', condition: 'Pochodzenie i data przy każdym fakcie'},
                {system: 'Proponowanie segmentu i kąta rozmowy', human: 'Odpowiedzialność za strategię i obietnicę', condition: 'Hipoteza jest widoczna jako hipoteza'},
                {system: 'Tworzenie oraz planowanie komunikacji', human: 'Decyzję o legalności kanału i uruchomieniu', condition: 'Zgody, limity, opt-out i audyt'},
                {system: 'Odpowiedzi na typowe pytania z bazy wiedzy', human: 'Wyjątki, negocjacje i zobowiązania', condition: 'Cytowane źródło i próg eskalacji'},
                {system: 'Klasyfikację intencji i następny krok', human: 'Rozstrzygnięcie niejednoznacznego fitu', condition: 'Dowód, confidence i możliwość override'},
                {system: 'Logowanie oraz aktualizację zatwierdzonych pól', human: 'Właścicielstwo relacji i jakości CRM', condition: 'Zmiana widoczna przed nadpisaniem'},
            ]}
        />

        <h2 className="toc">GigaSell.AI jako przykład implementacji</h2>
        <Txt className="justify">
            Materiały GigaSell.AI opisują system, który wyszukuje potencjalne firmy, wzbogaca wiedzę o kontach,
            przygotowuje dopasowaną komunikację, prowadzi wieloetapowy follow-up, odpowiada z wiedzy o produkcie i
            przekazuje kontakt po osiągnięciu ustalonego celu. Z perspektywy tej publikacji najciekawsze nie są nazwy
            funkcji, lecz trzy decyzje architektoniczne.
        </Txt>
        <NumberedList items={[
            {title: 'Najpierw próbka i dopasowanie', description: <>Przed kampanią zespół może pokazać przykładowe konta i komunikację. Demo nie powinno wysyłać wiadomości; służy zatwierdzeniu kierunku.</>},
            {title: 'Konwersja jest konfigurowalna', description: <>Celem nie zawsze jest spotkanie. Może nim być dalsza kwalifikacja, konkretna odpowiedź, zakup albo przekazanie poprawnych danych do CRM.</>},
            {title: 'Relacja ma stan i przyszłość', description: <>Brak gotowości dziś nie musi oznaczać serii mechanicznych przypomnień. System przechowuje kontekst i może wrócić w określonym momencie lub po sygnale.</>},
        ]}/>
        <Sidenote>
            Prezentacja GigaSell.AI zawiera również hasła sprzedażowe, prognozy, deklaracje bezpieczeństwa i wyniki bez
            pełnej metodologii. Nie traktujemy ich tutaj jako dowodu skuteczności produktu. Aktualne funkcje, kanały,
            integracje, warunki prawne i zabezpieczenia trzeba zweryfikować w konkretnym wdrożeniu oraz umowie.
        </Sidenote>

        <h2 className="toc">Kiedy taki model nie pasuje</h2>
        <Table
            columns={[
                {header: 'Sytuacja', accessor: 'situation'},
                {header: 'Dlaczego to ryzyko', accessor: 'risk'},
                {header: 'Lepszy pierwszy krok', accessor: 'step'},
            ]}
            data={[
                {situation: 'Brak jednoznacznego ICP i propozycji wartości', risk: 'Agent skaluje przypadkową listę i ogólny przekaz', step: 'Ręczny research oraz 10–20 rozmów'},
                {situation: 'Kilka bardzo dużych kont rocznie', risk: 'Relacja i praca account teamu dominują nad wolumenem', step: 'Copilot researchu i account planning'},
                {situation: 'Oferta zmienia się przy każdym kliencie', risk: 'Baza wiedzy nie definiuje bezpiecznych zobowiązań', step: 'Asystent discovery i draft oferty'},
                {situation: 'Brak zgody na kanał lub niejasna podstawa', risk: 'Skala zwiększa skutek naruszenia', step: 'Analiza prawna oraz proces pozyskiwania zgód'},
                {situation: 'CRM i dane są niespójne', risk: 'Automatyzacja powiela duplikaty i błędne tożsamości', step: 'Porządek danych, reguły merge i routing'},
                {situation: 'Zespół nie ma właściciela wyjątków', risk: 'Human in the loop staje się martwą kolejką', step: 'SLA, dyżur, limity i kill switch'},
            ]}
        />

        <h2 className="toc">Uruchamiaj autonomię etapami</h2>
        <NumberedList items={[
            {title: 'Tryb obserwacji', description: <>System analizuje historyczne przypadki i nie wykonuje akcji. Porównujesz wynik z decyzjami zespołu.</>},
            {title: 'Tryb sugestii', description: <>AI tworzy karty kont, wiadomości i next steps, ale człowiek wszystko zatwierdza.</>},
            {title: 'Tryb ograniczonej egzekucji', description: <>Automatycznie przechodzą tylko sprawdzone klasy niskiego ryzyka, z limitami i opóźnieniem umożliwiającym zatrzymanie.</>},
            {title: 'Tryb zarządzania wyjątkami', description: <>Człowiek nadzoruje dashboard, próbkę oraz przypadki przekraczające progi. Każda nowa klasa zaczyna ponownie od sugestii.</>},
        ]}/>
        <CheckList qr={{id: 'automation-readiness'}} items={[
            {title: 'Cel i baseline', description: 'Jedna konwersja, obecny wynik, koszt i czas procesu.'},
            {title: 'ICP i wykluczenia', description: 'Kryteria fit/no-fit, dozwolone źródła oraz suppression list.'},
            {title: 'Prawo kanału', description: 'Udokumentowana analiza odbiorcy, zgody, treści, kanału i opt-out.'},
            {title: 'Wersjonowana wiedza', description: 'Oferta, ceny, dowody, zakazy i właściciele dokumentów.'},
            {title: 'Testy graniczne', description: 'Brak danych, konflikt, duplikat, zły odbiorca, skarga i awaria.'},
            {title: 'Hand-off', description: 'Próg gotowości, komplet przekazania, właściciel i czas reakcji.'},
            {title: 'KPI i guardraile', description: 'Jakość, czas, lejek, koszt, skargi, błędy i porównywalna kohorta.'},
            {title: 'Kill switch', description: 'Jedna osoba może zatrzymać wysyłkę, kolejkę i kolejne akcje.'},
        ]}/>

        <h2 className="toc">Karta autonomicznej kampanii</h2>
        <AiPrompt
            qr={{id: 'automation-charter'}}
            title="Zaprojektuj system od celu do bezpiecznego hand-offu"
            prompt={`Zaprojektuj kartę autonomicznego procesu pozyskiwania klientów B2B dla:
- oferta: [OFERTA],
- ICP: [ICP],
- rynek i kanały: [RYNEK, KANAŁY],
- końcowa konwersja: [KONWERSJA],
- CRM i systemy: [SYSTEMY].

Najpierw wskaż brakujące informacje. Następnie opisz:
1. kryteria fit, no-fit i listę wykluczeń,
2. dozwolone źródła oraz pola danych z okresem retencji,
3. stany procesu od odkrycia konta do hand-offu,
4. co robi reguła, model AI, integracja i człowiek,
5. bramki prawne i jakościowe przed każdą nieodwracalną akcją,
6. bazę wiedzy, zakazane obietnice i procedurę „nie wiem”,
7. limity wolumenu, liczby prób, retry, timeout i kill switch,
8. KPI prowadzące, wynikowe, ekonomiczne i guardraile,
9. czterostopniowy plan: obserwacja → sugestia → ograniczona egzekucja → zarządzanie wyjątkami.

Nie zakładaj, że cold outreach jest dozwolony. Nie wymyślaj danych, zgód ani funkcji narzędzi. Każdą hipotezę oznacz i przypisz osobę odpowiedzialną za jej weryfikację.`}
        />
        <Txt className="justify">
            Najlepszy test pełnej automatyzacji nie brzmi „ile osób zastąpi?”, lecz: czy system szybciej rozpoznaje
            właściwy moment, prowadzi spójny dialog, zatrzymuje się przy niepewności i przekazuje handlowcowi lepiej
            przygotowaną relację. Jeśli nie potrafisz tego pokazać na porównywalnej kohorcie, masz efektowne demo — nie
            jeszcze działający system pozyskiwania klientów.
        </Txt>
    </Chapter>
)

export default Content;
