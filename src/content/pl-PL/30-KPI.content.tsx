import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {CheckList} from "@/book-elements/elements/CheckList/CheckList.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {EvidenceLadder} from "./parts/BookVisuals.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'KPI',
            subtitle: 'Jak mierzyć jakość pracy AI w sprzedaży B2B, żeby nie nagradzać spamu i pozornej produktywności.',
        }}
        colorSchema={{accent: '#a13d2d', textOnAccent: '#ffffff', lightBg: '#fbe7df'}}
    >
        <h2 className="toc">Jedna liczba nie wystarczy</h2>
        <Txt className="justify">
            Jeżeli dashboard pokazuje tylko liczbę wygenerowanych wiadomości, system nauczy organizację generować
            wiadomości. Jeżeli pokazuje wyłącznie response rate, może nagradzać kontrowersyjne zaczepki. Jeżeli mierzy
            tylko oszczędzony czas, może ukryć koszt poprawek i utracone zaufanie. <HL>Dobry system KPI łączy jakość,
            przepływ, rezultat, ekonomię i ryzyko</HL>.
        </Txt>
        <Table
            columns={[
                {header: 'Warstwa', accessor: 'layer'},
                {header: 'Pytanie', accessor: 'question'},
                {header: 'Przykładowe KPI', accessor: 'metrics'},
            ]}
            data={[
                {layer: 'Wejście', question: 'Czy AI dostało wystarczający i legalny kontekst?', metrics: 'kompletność danych, świeżość, pokrycie źródłami'},
                {layer: 'Jakość', question: 'Czy wynik jest poprawny i użyteczny?', metrics: 'trafność, groundedness, zgodność z formatem, akceptacja'},
                {layer: 'Proces', question: 'Czy przepływ jest szybszy i stabilny?', metrics: 'mediana i p90 czasu, błędy, retry, eskalacje'},
                {layer: 'Sprzedaż', question: 'Czy rośnie liczba wartościowych rozmów i decyzji?', metrics: 'positive reply, SQL, opportunity, win rate, cykl'},
                {layer: 'Ekonomia', question: 'Czy efekt przewyższa koszt całkowity?', metrics: 'koszt na zatwierdzony wynik, koszt szansy, payback'},
                {layer: 'Ryzyko', question: 'Czy nie płacimy reputacją lub naruszeniem?', metrics: 'skargi, opt-out, incydenty, nieuprawnione wysyłki'},
            ]}
        />
        <h2 className="toc">Zacznij od karty wyniku</h2>
        <NumberedList items={[
            {title: 'Jednostka analizy', description: <>Wiadomość, konto, rozmowa, szansa czy cały kwartał? Nie mieszaj poziomów.</>},
            {title: 'Mianownik', description: <>„30 odpowiedzi” nic nie znaczy bez liczby dostarczonych wiadomości i grupy docelowej.</>},
            {title: 'Okno czasu', description: <>Dla reply rate wystarczą dni; dla win rate potrzebujesz pełnego cyklu sprzedaży.</>},
            {title: 'Punkt odniesienia', description: <>Proces manualny, poprzednia wersja, grupa kontrolna lub cel operacyjny.</>},
            {title: 'Segment', description: <>Kanał, rynek, źródło leada, seniority, wartość szansy i właściciel procesu.</>},
            {title: 'Guardrail', description: <>Metryka, której nie wolno pogorszyć: skargi, wypisy, błędne zobowiązania, marża.</>},
        ]}/>
        <h2 className="toc">KPI jakości treści i decyzji</h2>
        <Table
            columns={[
                {header: 'Miernik', accessor: 'metric'},
                {header: 'Definicja', accessor: 'definition'},
                {header: 'Pułapka', accessor: 'trap'},
            ]}
            data={[
                {metric: 'Acceptance rate', definition: 'Wyniki zatwierdzone bez istotnej zmiany / wszystkie ocenione wyniki', trap: 'Kliknięcie „akceptuj” bez czytania'},
                {metric: 'Edit distance', definition: 'Zakres zmian między draftem a wersją wysłaną', trap: 'Mała zmiana nie oznacza prawdziwości'},
                {metric: 'Groundedness', definition: 'Twierdzenia wspierane przez wskazane źródło / twierdzenia weryfikowalne', trap: 'Źródło może być słabe lub stare'},
                {metric: 'Field accuracy', definition: 'Poprawne wartości pól CRM / sprawdzone wartości', trap: 'Brak pola pomylony z wartością „nie”'},
                {metric: 'Precision kwalifikacji', definition: 'Rzeczywiście trafne szanse / szanse oznaczone jako trafne', trap: 'Model może odrzucać zbyt wiele'},
                {metric: 'Recall kwalifikacji', definition: 'Wykryte trafne szanse / wszystkie rzeczywiście trafne szanse', trap: 'Wysoki recall może zalewać zespół śmieciami'},
                {metric: 'Calibration', definition: 'Czy deklarowane 80% pewności oznacza ok. 80% poprawnych przypadków?', trap: 'Pewność językowa modelu nie jest prawdopodobieństwem'},
                {metric: 'Override rate', definition: 'Decyzje AI zmienione przez człowieka / decyzje sprawdzone', trap: 'Spadek może oznaczać automatyczne zaufanie'},
            ]}
        />
        <Sidenote>
            Dla klasyfikacji zawsze oglądaj macierz pomyłek. W sprzedaży koszt false positive — czas poświęcony słabej
            szansie — jest inny niż koszt false negative — utracona dobra szansa. Próg ustawiasz według ekonomii i
            przepustowości zespołu, nie według abstrakcyjnej „dokładności”.
        </Sidenote>
        <h2 className="toc">KPI procesu</h2>
        <Table
            columns={[
                {header: 'Miernik', accessor: 'metric'},
                {header: 'Jak liczyć', accessor: 'formula'},
                {header: 'Po co', accessor: 'why'},
            ]}
            data={[
                {metric: 'Time to first useful draft', formula: 'Od dostępnego wejścia do draftu zaakceptowanego jako baza', why: 'Oddziela szybkość generacji od użyteczności'},
                {metric: 'Time to approved output', formula: 'Od wejścia do zatwierdzenia, mediana i p90', why: 'Pokazuje kolejki oraz trudne przypadki'},
                {metric: 'Touch time', formula: 'Aktywny czas człowieka na sprawdzenie i poprawę', why: 'Mierzy realną oszczędność pracy'},
                {metric: 'Automation completion rate', formula: 'Przebiegi zakończone bez naprawy / wszystkie przebiegi', why: 'Wykrywa kruchość integracji'},
                {metric: 'Escalation rate', formula: 'Przypadki przekazane człowiekowi / wszystkie przypadki', why: 'Pomaga projektować zakres autonomii'},
                {metric: 'Duplicate/error rate', formula: 'Duplikaty lub błędne akcje / wszystkie akcje', why: 'Chroni CRM i kanały komunikacji'},
                {metric: 'Decision latency', formula: 'Od pojawienia się sygnału do zatwierdzonej decyzji lub działania', why: 'Mierzy wartość szybszej reakcji, nie samą generację'},
                {metric: 'Time to insight', formula: 'Od rozpoczęcia researchu do wniosku z dowodami', why: 'Pokazuje, czy AI skraca analizę bez obniżenia jakości'},
                {metric: 'Alert precision', formula: 'Użyteczne alerty / wszystkie alerty sprawdzone', why: 'Chroni zespół przed zmęczeniem fałszywymi alarmami'},
            ]}
        />
        <h2 className="toc">KPI sprzedażowe: buduj lejek przyczynowy</h2>
        <Txt className="justify">
            AI najpierw zmienia zachowanie operacyjne, dopiero potem wynik. Jeżeli automatyzujesz research, oczekujesz
            skrócenia czasu przygotowania i większego pokrycia źródłami. To powinno zwiększyć trafność wiadomości, potem
            positive reply rate, liczbę kwalifikowanych rozmów i w końcu pipeline. Gdy skaczesz od liczby promptów do
            przychodu, tracisz możliwość diagnozy.
        </Txt>
        <Table
            columns={[
                {header: 'Etap', accessor: 'stage'},
                {header: 'Miernik prowadzący', accessor: 'leading'},
                {header: 'Miernik wynikowy', accessor: 'lagging'},
            ]}
            data={[
                {stage: 'Prospecting', leading: 'trafność kont, pokrycie triggerami', lagging: 'positive reply / dostarczone'},
                {stage: 'Discovery', leading: 'pokrycie kryteriów i jakość next steps', lagging: 'meeting → qualified opportunity'},
                {stage: 'Pipeline', leading: 'czas do decyzji go/no-go, kompletność ról', lagging: 'win rate i długość cyklu'},
                {stage: 'Follow-up', leading: 'czas wysyłki, zgodność ustaleń', lagging: 'wykonane next steps i powroty'},
                {stage: 'Inbound', leading: 'czas do pierwszej użytecznej reakcji, poprawny routing', lagging: 'kontakt, kwalifikacja i konwersja kohorty'},
                {stage: 'Coaching', leading: 'pokrycie audytem, konkretność feedbacku', lagging: 'zmiana zachowania i konwersji kohorty'},
            ]}
        />
        <Sidenote>
            W analizie InsideSales z 2021 r. obejmującej ponad 55 mln aktywności, 5,7 mln leadów inbound i ponad 400
            firm współczynnik konwersji był osiem razy wyższy dla pierwszej próby w ciągu pięciu minut niż dla prób
            podejmowanych później, do 24 godzin. To mocny argument za mierzeniem speed-to-lead, ale nie uniwersalna
            obietnica: dane dotyczą leadów przychodzących i pochodzą od dostawcy technologii sprzedażowej.
        </Sidenote>
        <h2 className="toc">Positive reply zamiast surowego response rate</h2>
        <Txt className="justify">
            Odpowiedź „proszę mnie usunąć” zwiększa response rate. Dlatego zdefiniuj pozytywną odpowiedź przed
            eksperymentem: zainteresowanie rozmową, przekierowanie do właściwej osoby, prośba o materiał albo wskazany
            termin powrotu. Raportuj osobno odpowiedzi neutralne, negatywne, automatyczne i skargi. Dla e-maila pokazuj
            także delivery rate, ponieważ poprawa odpowiedzi może wynikać ze zmiany jakości listy.
        </Txt>
        <h2 className="toc">Ekonomia pełnego procesu</h2>
        <Txt className="justify">
            Koszt AI to nie tylko subskrypcja. Dodaj integrację, czyszczenie danych, przygotowanie wiedzy, ocenę wyników,
            poprawki, monitoring, incydenty i koszt zmiany dostawcy. Z drugiej strony nie licz całego „zaoszczędzonego
            czasu” jako przychodu. Wartość pojawia się dopiero, gdy czas zostaje przeniesiony na czynność o większej
            wartości lub pozwala uniknąć zatrudnienia.
        </Txt>
        <Table
            columns={[
                {header: 'Wskaźnik', accessor: 'metric'},
                {header: 'Wzór roboczy', accessor: 'formula'},
            ]}
            data={[
                {metric: 'Koszt zatwierdzonego wyniku', formula: '(licencje + użycie + praca kontroli + awarie) / zatwierdzone wyniki'},
                {metric: 'Wartość uwolnionej przepustowości', formula: 'odzyskane godziny × udział wykorzystany na pracę wartościową × koszt godziny'},
                {metric: 'Koszt błędu', formula: 'częstość błędu × średni wpływ finansowy/reputacyjny/prawny'},
                {metric: 'ROI pilota', formula: '(wartość korzyści − pełny koszt) / pełny koszt'},
                {metric: 'Payback', formula: 'koszt wdrożenia / miesięczna korzyść netto'},
            ]}
        />
        <h2 className="toc">Jak zaprojektować test</h2>
        <NumberedList items={[
            {title: 'Zapisz hipotezę', description: <>„AI skróci medianę czasu follow-upu o 50%, bez pogorszenia zgodności ustaleń i liczby skarg”.</>},
            {title: 'Zamroź definicje', description: <>Ustal przed startem, co jest poprawką istotną, pozytywną odpowiedzią i incydentem.</>},
            {title: 'Zbuduj baseline', description: <>Zmierz porównywalny okres lub losowo przydziel przypadki do procesu A i B.</>},
            {title: 'Kontroluj segmenty', description: <>Nie porównuj inboundu z cold outboundem ani enterprise z SMB.</>},
            {title: 'Mierz wystarczająco długo', description: <>Jakość draftu widać szybko; win rate dopiero po domknięciu kohorty.</>},
            {title: 'Ustal stop/go', description: <>Zdefiniuj próg sukcesu, guardrail i warunek natychmiastowego zatrzymania.</>},
        ]}/>
        <EvidenceLadder/>
        <h2 className="toc">Minimalny dashboard AI w sprzedaży</h2>
        <CheckList qr={{id: 'kpi-dashboard'}} items={[
            {title: 'Wolumen z mianownikiem', description: 'Liczba przypadków wejściowych, zakończonych, ocenionych i wysłanych.'},
            {title: 'Jakość na próbce', description: 'Acceptance, groundedness, błędy krytyczne i zgodność z regułami.'},
            {title: 'Czas jako rozkład', description: 'Mediana oraz p90, a nie tylko średnia.'},
            {title: 'Lejek biznesowy', description: 'Od użytecznego wyniku do positive reply, SQL, opportunity i win.'},
            {title: 'Koszt pełny', description: 'Technologia, praca człowieka, wdrożenie, utrzymanie i błędy.'},
            {title: 'Guardraile', description: 'Skargi, opt-out, halucynacje istotne, dane bez uprawnienia i nieautoryzowane akcje.'},
            {title: 'Wersja systemu', description: 'Model, prompt, baza wiedzy i workflow przypisane do wyniku.'},
        ]}/>
        <Txt className="justify">
            LinkedIn i Ipsos raportowali w 2025 r. między innymi deklarowany wzrost response rate o 28% wśród zespołów
            używających AI do personalizacji oraz średnie skrócenie cyklu o tydzień przy automatyzacji CRM. To dobry
            benchmark hipotezy, ale nie target do skopiowania. Twoim źródłem prawdy jest eksperyment na własnym
            procesie, z własnym segmentem i kosztem.
        </Txt>
    </Chapter>
)

export default Content;
