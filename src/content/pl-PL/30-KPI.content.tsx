import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {CheckList} from "@/book-elements/elements/CheckList/CheckList.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {EvidenceLadder} from "./parts/BookVisuals.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Mierniki (KPI)',
            subtitle: 'Jak mierzyć pracę AI w sprzedaży B2B, żeby nie nagradzać spamu i pozornej wydajności.',
        }}
        colorSchema={{accent: '#a13d2d', textOnAccent: '#ffffff', lightBg: '#fbe7df'}}
    >
        <h2 className="toc">Jedna liczba nie wystarczy</h2>
        <Txt className="justify">
            KPI to skrót od angielskiego „Key Performance Indicator”, czyli kluczowy miernik wyniku. Jeżeli raport
            pokazuje tylko liczbę wiadomości utworzonych przez AI, zespół nauczy się tworzyć ich więcej. Jeżeli
            pokazuje wyłącznie odsetek odpowiedzi, może nagradzać zaczepki, które wywołują irytację. Jeżeli mierzy tylko
            oszczędzony czas, może ukryć koszt poprawek i utracone zaufanie. <HL>Dlatego trzeba mierzyć jakość, przebieg
            pracy, wynik sprzedaży, pełny koszt i ryzyko</HL>.
        </Txt>
        <Table
            columns={[
                {header: 'Obszar', accessor: 'layer'},
                {header: 'Pytanie', accessor: 'question'},
                {header: 'Przykładowe mierniki', accessor: 'metrics'},
            ]}
            data={[
                {layer: 'Dane wejściowe', question: 'Czy AI dostało wystarczające, aktualne i legalnie użyte informacje?', metrics: 'kompletność danych, aktualność, udział informacji ze źródłem'},
                {layer: 'Jakość', question: 'Czy wynik jest poprawny i przydatny?', metrics: 'trafność, oparcie w źródłach, zgodność z formatem, zatwierdzenie'},
                {layer: 'Przebieg pracy', question: 'Czy praca jest szybsza i stabilna?', metrics: 'typowy czas, czas trudnych przypadków, błędy, ponowienia, przekazania człowiekowi'},
                {layer: 'Sprzedaż', question: 'Czy rośnie liczba wartościowych rozmów i decyzji?', metrics: 'pozytywne odpowiedzi, zakwalifikowane szanse, wygrane, długość cyklu'},
                {layer: 'Koszt', question: 'Czy korzyść przewyższa pełny koszt?', metrics: 'koszt zatwierdzonego wyniku, koszt utraconej szansy, czas zwrotu'},
                {layer: 'Ryzyko', question: 'Czy nie płacimy reputacją albo naruszeniem prawa?', metrics: 'skargi, rezygnacje, incydenty, wysyłki bez uprawnień'},
            ]}
        />

        <h2 className="toc">Zacznij od karty wyniku</h2>
        <Txt className="justify">
            Karta wyniku to krótka definicja tego, co dokładnie będziesz liczyć. Bez niej dwie osoby mogą używać tej
            samej nazwy miernika, a liczyć coś innego. „Liczba odpowiedzi” może oznaczać wszystkie odpowiedzi, tylko
            odpowiedzi od właściwych osób albo wyłącznie zaproszenia do dalszej rozmowy. Każda wersja prowadzi do innej
            oceny próby.
        </Txt>
        <NumberedList items={[
            {title: 'Wybierz jednostkę', description: <>Ustal, czy oceniasz wiadomość, firmę, rozmowę, szansę sprzedaży czy cały kwartał. Nie łącz poziomów. Przykład: poprawność pól badaj na pojedynczych rekordach CRM, a wygrane na zamkniętych szansach.</>},
            {title: 'Podaj liczbę wszystkich przypadków', description: <>„30 odpowiedzi” nic nie znaczy bez liczby dostarczonych wiadomości i opisu odbiorców. Zapisz więc: 30 pozytywnych odpowiedzi na 1000 dostarczonych wiadomości do dyrektorów produkcji.</>},
            {title: 'Ustal okres', description: <>Odpowiedzi na wiadomość można ocenić po kilku dniach. Wpływ na wygrane wymaga zakończenia pełnego cyklu sprzedaży. Nie oceniaj obu wyników po tygodniu.</>},
            {title: 'Wybierz punkt odniesienia', description: <>Porównaj z dotychczasowym sposobem pracy, poprzednią wersją systemu, podobną grupą bez AI albo ustalonym celem. Bez porównania szybki wynik może nadal być gorszy od obecnego.</>},
            {title: 'Rozdziel grupy', description: <>Kanał, rynek, źródło kontaktu, wielkość firmy i właściciel procesu mogą zmieniać wynik. Nie ukrywaj tych różnic w jednej średniej.</>},
            {title: 'Ustal granicę bezpieczeństwa', description: <>Wskaż miernik, którego nie wolno pogorszyć, na przykład liczbę skarg, błędne ceny, marżę albo rezygnacje z kontaktu. Przekroczenie granicy zatrzymuje próbę.</>},
        ]}/>
        <Table
            avoidBreak
            columns={[
                {header: 'Przykład', accessor: 'kind'},
                {header: 'Zapis', accessor: 'definition'},
                {header: 'Dlaczego', accessor: 'reason'},
            ]}
            data={[
                {kind: 'Źle', definition: '„AI poprawi odpowiedzi i oszczędzi czas.”', reason: 'Nie wiadomo, co jest odpowiedzią, jaki czas mierzymy ani z czym porównujemy.'},
                {kind: 'Dobrze', definition: '„W sierpniu w grupie 200 podobnych firm porównamy nowy i dotychczasowy sposób. Zmierzymy pozytywne odpowiedzi, czas kontroli szkicu i skargi.”', reason: 'Wskazano grupę, okres, porównanie, wynik jakościowy i granicę bezpieczeństwa.'},
            ]}
        />

        <PB/>
        <h2 className="toc">Mierniki jakości treści i decyzji</h2>
        <Table
            columns={[
                {header: 'Miernik', accessor: 'metric'},
                {header: 'Jak liczyć', accessor: 'definition'},
                {header: 'Pułapka', accessor: 'trap'},
            ]}
            data={[
                {metric: 'Odsetek zatwierdzeń', definition: 'Wyniki zatwierdzone bez ważnej zmiany / wszystkie ocenione wyniki', trap: 'Pracownik może klikać „akceptuj” bez czytania'},
                {metric: 'Zakres poprawek', definition: 'Różnica między szkicem a wersją wysłaną', trap: 'Mała poprawka nie dowodzi prawdziwości'},
                {metric: 'Oparcie w źródłach', definition: 'Sprawdzalne twierdzenia poparte wskazanym źródłem / wszystkie sprawdzalne twierdzenia', trap: 'Źródło może być słabe lub stare'},
                {metric: 'Poprawność pól', definition: 'Poprawne wartości pól CRM / sprawdzone wartości', trap: 'Brak informacji może zostać pomylony z odpowiedzią „nie”'},
                {metric: 'Trafność wyboru', definition: 'Dobre szanse wśród szans wskazanych przez system', trap: 'System może wskazywać bardzo mało szans'},
                {metric: 'Kompletność wyboru', definition: 'Dobre szanse wykryte przez system / wszystkie rzeczywiście dobre szanse', trap: 'System może wskazywać za dużo słabych szans'},
                {metric: 'Zgodność pewności z wynikiem', definition: 'Czy ocena 80% oznacza około 80 poprawnych przypadków na 100 podobnych?', trap: 'Pewny ton odpowiedzi nie jest obliczonym prawdopodobieństwem'},
                {metric: 'Odsetek zmian decyzji', definition: 'Decyzje AI zmienione przez człowieka / sprawdzone decyzje', trap: 'Spadek może oznaczać bezmyślne zaufanie'},
            ]}
        />

        <h2 className="toc">Dwa rodzaje pomyłek kosztują inaczej</h2>
        <Txt className="justify">
            Gdy system dzieli szanse na „warte dalszej pracy” i „niewarte dalszej pracy”, może pomylić się na dwa
            sposoby. Pierwszy to fałszywy alarm: system wskazuje słabą szansę jako dobrą. Handlowiec poświęca jej czas,
            przygotowuje ofertę i angażuje specjalistów, choć transakcja nie miała realnych podstaw. Drugi błąd to
            przeoczenie: system odrzuca dobrą szansę. Firma traci rozmowę, którą mogła wygrać.
        </Txt>
        <Txt className="justify">
            Nie ma jednego progu dobrego dla każdej firmy. Zespół z pięcioma handlowcami i setkami zgłoszeń może
            zaakceptować więcej przeoczeń, aby chronić czas ludzi. Firma sprzedająca kilka bardzo dużych kontraktów
            rocznie może woleć sprawdzić więcej słabych sygnałów, bo koszt przeoczenia jednej dobrej szansy jest wysoki.
            Próg ustawiaj więc według kosztu obu pomyłek i liczby spraw, które zespół potrafi obsłużyć.
        </Txt>
        <Table
            avoidBreak
            columns={[
                {header: 'Pomyłka', accessor: 'error'},
                {header: 'Co robi system', accessor: 'action'},
                {header: 'Koszt dla sprzedaży', accessor: 'cost'},
                {header: 'Jak sprawdzić', accessor: 'check'},
            ]}
            data={[
                {error: 'Fałszywy alarm', action: 'Wskazuje słabą szansę jako dobrą', cost: 'Czas handlowca, koszt oferty, zawyżony obraz szans', check: 'Przejrzyj wskazane szanse, które później szybko odpadły'},
                {error: 'Przeoczenie', action: 'Odrzuca dobrą szansę', cost: 'Utracona rozmowa i możliwy przychód', check: 'Losowo sprawdzaj również odrzucone szanse'},
            ]}
        />

        <h2 className="toc">Mierniki przebiegu pracy</h2>
        <Table
            columns={[
                {header: 'Miernik', accessor: 'metric'},
                {header: 'Jak liczyć', accessor: 'formula'},
                {header: 'Po co', accessor: 'why'},
            ]}
            data={[
                {metric: 'Czas do pierwszego użytecznego szkicu', formula: 'Od gotowych danych wejściowych do szkicu przyjętego jako podstawa', why: 'Oddziela szybkość tworzenia od przydatności'},
                {metric: 'Czas do zatwierdzenia', formula: 'Od danych wejściowych do zatwierdzenia; typowy czas i granica dla 90% przypadków', why: 'Pokazuje kolejki i najtrudniejsze przypadki'},
                {metric: 'Aktywny czas człowieka', formula: 'Minuty poświęcone na sprawdzenie i poprawę', why: 'Mierzy rzeczywistą oszczędność pracy'},
                {metric: 'Odsetek poprawnych zakończeń', formula: 'Przebiegi zakończone bez naprawy / wszystkie przebiegi', why: 'Wykrywa niestabilne połączenia systemów'},
                {metric: 'Odsetek przekazań człowiekowi', formula: 'Przypadki przekazane człowiekowi / wszystkie przypadki', why: 'Pomaga dobrać bezpieczny zakres automatyzacji'},
                {metric: 'Odsetek duplikatów i błędów', formula: 'Duplikaty lub błędne działania / wszystkie działania', why: 'Chroni CRM i kanały komunikacji'},
                {metric: 'Czas do decyzji', formula: 'Od pojawienia się sygnału do zatwierdzonej decyzji lub działania', why: 'Mierzy szybkość reakcji, a nie tylko tworzenia tekstu'},
                {metric: 'Czas analizy', formula: 'Od rozpoczęcia zbierania materiału do wniosku popartego źródłami', why: 'Pokazuje, czy AI skraca analizę bez obniżenia jakości'},
                {metric: 'Trafność alarmów', formula: 'Użyteczne alarmy / wszystkie sprawdzone alarmy', why: 'Chroni zespół przed nadmiarem fałszywych ostrzeżeń'},
            ]}
        />
        <Sidenote>
            Czasem spotkasz zapis „p90 czasu”. Oznacza on wartość, której nie przekroczyło 90% przypadków. Jeżeli
            p90 wynosi 40 minut, dziewięć na dziesięć spraw zakończyło się w czasie do 40 minut, a co dziesiąta trwała
            dłużej. Ta liczba pokazuje trudne przypadki, które znikają w zwykłej średniej.
        </Sidenote>

        <PB/>
        <h2 className="toc">Mierniki sprzedaży układaj w łańcuch</h2>
        <Txt className="justify">
            AI najpierw zmienia sposób pracy, a dopiero potem może wpłynąć na wynik. Po automatyzacji analizy konta
            sprawdź, czy skrócił się czas przygotowania i czy więcej twierdzeń ma źródło. Następnie obserwuj trafność
            wiadomości, liczbę pozytywnych odpowiedzi, liczbę zakwalifikowanych rozmów i wartość szans sprzedaży.
            Przeskok od liczby poleceń dla AI prosto do przychodu uniemożliwia rozpoznanie, co naprawdę zadziałało.
        </Txt>
        <Table
            columns={[
                {header: 'Etap', accessor: 'stage'},
                {header: 'Wczesny miernik', accessor: 'leading'},
                {header: 'Późniejszy wynik', accessor: 'lagging'},
            ]}
            data={[
                {stage: 'Wybór firm', leading: 'trafność firm, udział firm z ważnym sygnałem zmiany', lagging: 'pozytywne odpowiedzi / dostarczone wiadomości'},
                {stage: 'Rozpoznanie potrzeb', leading: 'pokrycie kryteriów i jakość następnych kroków', lagging: 'rozmowa / zakwalifikowana szansa'},
                {stage: 'Szanse sprzedaży', leading: 'czas do decyzji „pracujemy dalej” albo „kończymy”, kompletność ról', lagging: 'odsetek wygranych i długość cyklu'},
                {stage: 'Wiadomość po spotkaniu', leading: 'czas wysyłki, zgodność z ustaleniami', lagging: 'wykonane następne kroki i powroty klientów'},
                {stage: 'Zapytania przychodzące', leading: 'czas do pierwszej użytecznej reakcji, przekazanie do właściwej osoby', lagging: 'kontakt, kwalifikacja i wynik danej grupy'},
                {stage: 'Rozwój handlowców', leading: 'udział sprawdzonych rozmów, konkretność informacji zwrotnej', lagging: 'zmiana zachowania i wynik kolejnej grupy rozmów'},
            ]}
        />
        <Sidenote>
            Analiza InsideSales z 2021 r. objęła ponad 55 mln aktywności, 5,7 mln zapytań przychodzących i ponad 400
            firm. Współczynnik konwersji był osiem razy wyższy, gdy pierwszą próbę kontaktu podjęto w ciągu pięciu minut,
            niż gdy zrobiono to później, do 24 godzin. To argument za mierzeniem czasu reakcji na zapytanie, ale nie
            uniwersalna obietnica. Dane pochodzą od dostawcy technologii sprzedażowej i nie dotyczą zimnego kontaktu.
        </Sidenote>

        <h2 className="toc">Liczba pozytywnych odpowiedzi zamiast wszystkich odpowiedzi</h2>
        <Txt className="justify">
            Odpowiedź „proszę mnie usunąć” zwiększa ogólny odsetek odpowiedzi, choć nie jest sukcesem. Dlatego przed
            próbą ustal, co uznajesz za pozytywną odpowiedź. Może to być zainteresowanie rozmową, przekierowanie do
            właściwej osoby, prośba o materiał albo wskazanie terminu powrotu. Osobno raportuj odpowiedzi neutralne,
            negatywne, automatyczne i skargi. Przy e-mailu pokazuj także liczbę wiadomości dostarczonych. Wzrost liczby
            odpowiedzi może wynikać ze zmiany jakości listy, a nie z lepszego tekstu.
        </Txt>

        <h2 className="toc">Pełny koszt procesu</h2>
        <Txt className="justify">
            Subskrypcja jest tylko częścią kosztu AI. Dodaj połączenie systemów, czyszczenie danych, przygotowanie
            wiedzy, ocenę wyników, poprawki, nadzór, incydenty i koszt zmiany dostawcy. Nie licz też całego
            „zaoszczędzonego czasu” jako przychodu. Wartość pojawia się dopiero wtedy, gdy odzyskany czas przeznaczasz
            na ważniejszą pracę albo rzeczywiście unikasz dodatkowego zatrudnienia.
        </Txt>
        <Table
            columns={[
                {header: 'Wskaźnik', accessor: 'metric'},
                {header: 'Wzór roboczy', accessor: 'formula'},
            ]}
            data={[
                {metric: 'Koszt zatwierdzonego wyniku', formula: '(subskrypcje + użycie + kontrola + awarie) / zatwierdzone wyniki'},
                {metric: 'Wartość odzyskanego czasu', formula: 'odzyskane godziny × część wykorzystana na ważniejszą pracę × koszt godziny'},
                {metric: 'Koszt błędu', formula: 'częstość błędu × średni skutek finansowy, reputacyjny lub prawny'},
                {metric: 'Zwrot z próby', formula: '(wartość korzyści − pełny koszt) / pełny koszt'},
                {metric: 'Czas zwrotu', formula: 'koszt wdrożenia / miesięczna korzyść netto'},
            ]}
        />

        <PB/>
        <h2 className="toc">Jak zaprojektować próbę</h2>
        <Txt className="justify">
            Dobra próba odpowiada na jedno pytanie. Nie zmieniaj jednocześnie listy odbiorców, treści, kanału i sposobu
            pracy handlowca, bo nawet przy lepszym wyniku nie ustalisz przyczyny. Przed startem zapisz poniższe elementy
            w jednym dokumencie. Dzięki temu zespół nie przesunie zasad po zobaczeniu pierwszych danych.
        </Txt>
        <NumberedList items={[
            {title: 'Zapisz przypuszczenie', description: <>Nazwij oczekiwaną zmianę, grupę i granicę bezpieczeństwa. Przykład: „AI skróci typowy czas przygotowania wiadomości po spotkaniu z 30 do 15 minut, bez wzrostu liczby błędnych ustaleń”.</>},
            {title: 'Ustal definicje', description: <>Przed startem opisz, co jest ważną poprawką, pozytywną odpowiedzią i incydentem. Przykład: zmiana przecinka nie jest ważną poprawką, lecz zmiana ceny już tak.</>},
            {title: 'Zmierz dotychczasowy sposób', description: <>Zbierz wynik z podobnego okresu albo losowo podziel porównywalne przypadki między stary i nowy sposób. Nie porównuj gorącego sezonu ze spokojnym miesiącem.</>},
            {title: 'Porównuj podobne grupy', description: <>Nie zestawiaj zapytań przychodzących z zimnym kontaktem ani dużych firm z małymi. Jeżeli grupy się różnią, pokaż wyniki osobno.</>},
            {title: 'Daj wynikowi dojrzeć', description: <>Jakość szkicu widać po kilku dniach. Odsetek wygranych dopiero po zakończeniu cyklu sprzedaży. Wcześniej raportuj wynik jako niepełny.</>, pb: true},
            {title: 'Ustal decyzję z góry', description: <>Zapisz próg sukcesu, granicę bezpieczeństwa i warunek natychmiastowego zatrzymania. Przykład: rozwijamy próbę przy 30% krótszym czasie i nie więcej niż jednym błędzie krytycznym na 100 spraw.</>},
        ]}/>
        <Table
            avoidBreak
            columns={[
                {header: 'Zły projekt', accessor: 'bad'},
                {header: 'Lepszy projekt', accessor: 'good'},
            ]}
            data={[
                {bad: '„Włączamy AI całemu zespołowi i za miesiąc sprawdzamy sprzedaż.”', good: 'Połowa podobnych spraw przechodzi dotychczasową ścieżką, połowa z asystentem. Mierzymy czas, poprawki i błędy.'},
                {bad: '„Sukcesem będzie więcej wiadomości.”', good: 'Sukcesem będzie więcej pozytywnych odpowiedzi bez wzrostu skarg i czasu kontroli.'},
            ]}
        />
        <EvidenceLadder/>

        <h2 className="toc">Minimalny raport z pracy AI w sprzedaży</h2>
        <CheckList qr={{id: 'kpi-dashboard'}} items={[
            {title: 'Liczby z pełną podstawą', description: 'Liczba przypadków wejściowych, zakończonych, ocenionych i wysłanych.'},
            {title: 'Jakość na próbce', description: 'Odsetek zatwierdzeń, oparcie w źródłach, błędy krytyczne i zgodność z regułami.'},
            {title: 'Rozkład czasu', description: 'Typowy czas oraz wartość, której nie przekracza 90% przypadków, a nie tylko średnia.'},
            {title: 'Lejek sprzedaży', description: 'Od użytecznego wyniku przez pozytywną odpowiedź i zakwalifikowaną szansę do wygranej.'},
            {title: 'Pełny koszt', description: 'Technologia, praca człowieka, wdrożenie, utrzymanie i błędy.'},
            {title: 'Granice bezpieczeństwa', description: 'Skargi, rezygnacje, poważne zmyślenia, dane bez uprawnienia i działania bez zgody.'},
            {title: 'Wersja systemu', description: 'Model, polecenie, baza wiedzy i przebieg pracy przypisane do wyniku.'},
        ]}/>
    </Chapter>
)

export default Content;
