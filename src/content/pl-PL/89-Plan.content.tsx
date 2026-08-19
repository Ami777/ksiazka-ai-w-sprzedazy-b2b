import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Plan działania na 30 dni',
            subtitle: 'Jedna mała zmiana w procesie, cztery tygodnie pracy i decyzja oparta na wyniku.',
        }}
        colorSchema={{accent: '#4f5d2f', textOnAccent: '#ffffff', lightBg: '#edf2df'}}
    >
        <h2 className="toc">Wybierz proces, którego błąd można zatrzymać</h2>
        <Txt className="justify">
            Na pierwsze 30 dni nie wybieraj procesu, który sam wysyła tysiące wiadomości, zmienia ceny albo podejmuje
            decyzje o klientach. Wybierz pracę, która dziś zabiera czas, ma widoczny wynik i pozwala człowiekowi
            zatrzymać błąd przed jego skutkiem. Dobrym początkiem może być przygotowanie karty firmy, szkic wiadomości
            po spotkaniu albo propozycja zmian w CRM.
        </Txt>
        <Txt className="justify">
            Plan ma doprowadzić do decyzji, a nie do obowiązkowego wdrożenia. Po czterech tygodniach możesz rozwinąć
            rozwiązanie, poprawić je albo zakończyć próbę. Każdy z tych wyników jest wartościowy, jeśli wynika z danych,
            a nie z zachwytu nad demonstracją.
        </Txt>
        <Table
            columns={[
                {header: 'Tydzień', accessor: 'week'},
                {header: 'Praca', accessor: 'work'},
                {header: 'Oczekiwany wynik', accessor: 'result'},
                {header: 'Warunek przejścia dalej', accessor: 'gate'},
            ]}
            data={[
                {week: '1', work: 'Opisz obecny proces, problem, dane i ryzyko. Zbierz 20 typowych oraz trudnych przypadków.', result: 'Mapa procesu i wynik dotychczasowej pracy', gate: 'Jeden właściciel, jedno przypuszczenie i jasne kryteria jakości'},
                {week: '2', work: 'Używaj AI ręcznie. Zapisuj każdą poprawkę, brak danych i powód odrzucenia wyniku.', result: 'Lista powtarzalnych błędów i działające polecenie', gate: 'Kryteria jakości pozwalają dwóm osobom podobnie ocenić próbkę'},
                {week: '3', work: 'Automatycznie pobieraj dane i przekazuj wynik do kolejki zatwierdzeń. Nie wykonuj jeszcze działań wobec klienta.', result: 'Stabilny przepływ z dziennikiem zdarzeń', gate: 'Bezpieczna ścieżka ręczna, wyłącznik awaryjny i brak powielonych działań'},
                {week: '4', work: 'Porównaj nowy sposób z dotychczasowym na podobnych przypadkach.', result: 'Jakość, czas, koszt, błędy i decyzja', gate: 'Korzyść netto bez przekroczenia ustalonej granicy bezpieczeństwa'},
            ]}
        />
        <h2 className="toc">Co przygotować przed pierwszym dniem</h2>
        <NumberedList items={[
            {title: 'Właściciel', description: <>Jedna osoba odpowiada za wynik procesu i może zatrzymać próbę.</>},
            {title: 'Przypadki', description: <>Zbierz przykłady łatwe, typowe, niepełne, sprzeczne i takie, przy których system powinien odmówić.</>},
            {title: 'Punkt odniesienia', description: <>Zmierz czas, jakość, koszt i błędy obecnego sposobu pracy.</>},
            {title: 'Granica bezpieczeństwa', description: <>Ustal, jaki błąd lub poziom skarg natychmiast zatrzymuje próbę.</>},
            {title: 'Czas zespołu', description: <>Zaplanuj regularny przegląd wyników. Kontrola AI nie może być zadaniem wykonywanym „przy okazji”.</>},
        ]}/>
        <Txt className="justify">
            <HL>Dobre wdrożenie nie polega na tym, aby system zrobił jak najwięcej samodzielnie. Ma pomóc ludziom
            podejmować lepsze decyzje i zostawić im możliwość zatrzymania błędu</HL>.
        </Txt>
    </Chapter>
)

export default Content;
