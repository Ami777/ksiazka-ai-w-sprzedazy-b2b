import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {CheckList} from "@/book-elements/elements/CheckList/CheckList.tsx";
import {Fig} from "@/book-elements/elements/Img/Fig.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";
import {FlowDiagram, ProcessOverview} from "./parts/BookVisuals.tsx";

const WorkflowCard = ({goal, owner, input, gate, kpi, stop}: {
    goal: string,
    owner: string,
    input: string,
    gate: string,
    kpi: string,
    stop: string,
}) => (
    <Table
        columns={[
            {header: 'Pole', accessor: 'field'},
            {header: 'Definicja', accessor: 'value'},
        ]}
        data={[
            {field: 'Cel', value: goal},
            {field: 'Właściciel', value: owner},
            {field: 'Wejście', value: input},
            {field: 'Bramka człowieka', value: gate},
            {field: 'Główny miernik', value: kpi},
            {field: 'Warunek stop', value: stop},
        ]}
    />
)

const Content = () => (
    <Chapter
        intro={{
            title: 'Gotowe procesy',
            subtitle: 'Siedem procesów do wdrożenia, od asystenta do kontrolowanej automatyzacji.',
        }}
        colorSchema={{accent: '#24543d', textOnAccent: '#ffffff', lightBg: '#e1f1e7'}}
    >
        <h2 className="toc">Jak korzystać z tych procesów</h2>
        <Txt className="justify">
            Nie kopiuj całej automatyzacji pierwszego dnia. Najpierw uruchom proces ręcznie z AI, zbierz przypadki i
            doprecyzuj kryteria jakości. Potem zautomatyzuj przekazywanie danych. Na końcu, jeśli błędy są tanie i
            wykrywalne, zautomatyzuj działanie. Każdy opis poniżej wskazuje miejsce, w którym system ma się
            zatrzymać. <HL>Brak danych jest prawidłowym wynikiem, nie zaproszeniem do zgadywania</HL>.
        </Txt>
        <Txt className="justify">
            Każdy proces zaczyna się od sytuacji, którą znasz z pracy handlowej: przygotowania pierwszego kontaktu,
            rozmowy z klientem, uzupełniania CRM albo sprawdzania jakości rozmów. Najpierw wyjaśniamy, jaki problem
            rozwiązuje dany sposób pracy i kiedy ma sens. Dopiero potem pokazujemy jego wejście, właściciela, punkt
            kontroli oraz miernik wyniku. Nie musisz wdrażać wszystkich siedmiu procesów. Wybierz ten, który odpowiada
            najdroższej lub najbardziej uciążliwej przeszkodzie w Twoim zespole.
        </Txt>
        <ProcessOverview/>

        <h2 className="toc break-before-page">Proces 1. Sygnał → analiza → wiadomość</h2>
        <Txt className="justify">
            Ten proces pomaga przygotować pierwszy kontakt z firmą na podstawie konkretnego zdarzenia, a nie kilku
            przypadkowych zdań z internetu. Sprawdzi się, gdy handlowcy tracą dużo czasu na otwieranie kolejnych stron
            albo wysyłają podobne wiadomości do firm znajdujących się w zupełnie różnych sytuacjach. Wynikiem nie jest
            gotowa wysyłka. Jest nim krótki szkic z podanym źródłem, który handlowiec może szybko ocenić.
        </Txt>
        <FlowDiagram
            steps={[
                {actor: 'Człowiek', title: 'Wybiera konto i sygnał', description: 'Określa firmę oraz zdarzenie warte kontaktu.'},
                {actor: 'Automat', title: 'Zbiera źródła', description: 'Pobiera dozwolone informacje publiczne.'},
                {actor: 'AI', title: 'Oddziela fakt od hipotezy', description: 'Wskazuje dowód, brak danych i możliwy kontekst.'},
                {actor: 'AI', title: 'Tworzy krótki szkic', description: 'Pisze wiadomość z powodem kontaktu.'},
                {actor: 'Człowiek', title: 'Sprawdza i decyduje', description: 'Poprawia, odrzuca albo wysyła wiadomość.'},
            ]}
            caption="Wynikiem procesu jest sprawdzalny szkic, nie automatyczna wysyłka."
        />
        <WorkflowCard
            goal="Przygotować trafną hipotezę kontaktu dla wybranego konta bez masowej pseudo-personalizacji."
            owner="Handlowiec odpowiedzialny za pozyskanie klienta lub za dane konto."
            input="Zatwierdzona lista firm, profil idealnego klienta, oferta, publiczne źródła i dozwolone dane."
            gate="Człowiek zatwierdza fakt, hipotezę problemu, odbiorcę, kanał i treść przed wysyłką."
            kpi="Liczba pozytywnych odpowiedzi w porównywalnej grupie oraz czas do zatwierdzonego szkicu."
            stop="Brak wiarygodnego sygnału, brak podstawy kontaktu, niepewna tożsamość lub treść wymagająca obietnicy bez pokrycia."
        />
        <PB/>
        <NumberedList items={[
            {title: 'Wybierz firmę', description: <>Zaczynaj od profilu idealnego klienta i sygnału zmiany, nie od największej możliwej bazy.</>},
            {title: 'Zbierz fakty', description: <>Przeszukaj stronę firmy, raporty, ogłoszenia, komunikaty i wiarygodne media. Zachowaj link oraz datę.</>},
            {title: 'Oddziel hipotezę', description: <>Model ma oznaczyć, co wie, co wnioskuje i czego nie wie.</>},
            {title: 'Zaproponuj tematy rozmowy', description: <>Problem, możliwość albo wniosek. Najwyżej trzy, każdy powiązany z sygnałem.</>},
            {title: 'Napisz wersję krótką', description: <>Sygnał → hipoteza → pytanie. Bez biografii odbiorcy i fałszywej poufałości.</>},
            {title: 'Zatwierdź i ucz się', description: <>Zapisz wybrany kąt, poprawki i typ odpowiedzi. To buduje bibliotekę przypadków.</>},
        ]}/>
        <AiPrompt
            qr={{id: 'workflow-signal-message'}}
            title="Generator wiadomości opartej na sygnale"
            prompt={`Na podstawie zatwierdzonej karty konta przygotuj 3 wersje pierwszej wiadomości.

Każda wersja ma zawierać:
1. jeden fakt lub sygnał z podanym źródłem,
2. jedną ostrożnie sformułowaną hipotezę biznesową,
3. jedno pytanie, które pozwala hipotezę odrzucić,
4. maksymalnie 70 słów.

Nie używaj komplementów, danych prywatnych, presji, udawanej znajomości ani twierdzeń bez źródła. Jeżeli sygnał jest za słaby, nie twórz wiadomości i wyjaśnij dlaczego.`}
        />
        <Sidenote>
            W jednym z wdrożeń taki układ skrócił przygotowanie pojedynczego kontaktu z około 15 minut do 2–3 minut i
            pozwolił zwiększyć skalę wysyłki trzy- do pięciokrotnie. U Ciebie wynik może być inny. Porównuj podobne
            firmy i mierz nie tylko czas, lecz także pozytywne odpowiedzi oraz zakwalifikowane rozmowy.
        </Sidenote>

        <h2 className="toc break-before-page">Proces 2. Rozpoznanie potrzeb → raport → pokaz rozwiązania</h2>
        <Txt className="justify">
            Ten proces porządkuje drogę od pierwszej poważnej rozmowy do pokazu produktu. Ma sens wtedy, gdy klient po
            spotkaniu dostaje pusty formularz, a zespół buduje kosztowną prezentację na podstawie niepełnych notatek.
            AI pomaga wyciągnąć z rozmowy fakty i braki. Handlowiec sprawdza zapis, klient uzupełnia kontekst, a dopiero
            później zespół przygotowuje pokaz odpowiadający potwierdzonym potrzebom.
        </Txt>
        <FlowDiagram
            steps={[
                {actor: 'Klient', title: 'Opisuje sytuację', description: 'Rozmowa dostarcza faktów, celów i ograniczeń.'},
                {actor: 'AI', title: 'Porządkuje zapis', description: 'Wydobywa fakty, braki oraz cytaty z czasem.'},
                {actor: 'Człowiek', title: 'Ocena dopasowania', description: 'Zespół decyduje, czy może dostarczyć wartość.'},
                {actor: 'System', title: 'Tworzy pakiet', description: 'Przygotowuje raport i wstępny kwestionariusz.'},
                {actor: 'Klient', title: 'Potwierdza przed pokazem', description: 'Koryguje kontekst, na którym opiera się demo.'},
            ]}
            caption="Bramka dopasowania zatrzymuje kosztowny pokaz, gdy rozwiązanie nie odpowiada potrzebie."
        />
        <Fig src="/editorial-workflow-workshop.png" screen>
            Cały zespół powinien widzieć wejście, decyzje, bramki i wyjątki procesu.
        </Fig>
        <Sidenote>
            W działającym wdrożeniu ten proces łączy Google Meet, Fireflies, wewnętrzny system raportowy i formularz
            klienta. Nazwy aplikacji są wymienne. Liczy się kolejność sprawdzania informacji i zasada, że pokaz nie powstaje przed
            potwierdzeniem dopasowania.
        </Sidenote>
        <WorkflowCard
            goal="Zamienić rozmowę rozpoznającą potrzeby w sprawdzony obraz sytuacji, raport dla klienta i pokaz odpowiadający priorytetom."
            owner="Account Executive wspólnie z konsultantem rozwiązania."
            input="Nagranie lub notatki za zgodą, kryteria rozpoznania potrzeb, informacje klienta i katalog możliwości produktu."
            gate="Handlowiec zatwierdza fakty i cytaty; klient potwierdza najważniejsze potrzeby przed budową pokazu."
            kpi="Czas od rozmowy do raportu, udział poprawionych pól i odsetek zakwalifikowanych tematów przechodzących do pokazu."
            stop="Brak zgody na przetwarzanie, sprzeczne informacje, niepotwierdzona potrzeba albo pokaz wymagający fikcyjnych danych klienta."
        />
        <NumberedList items={[
            {title: 'Rozmowa rozpoznająca potrzeby', description: <>Handlowiec bada potrzeby, obecny proces, profil idealnego klienta, propozycję wartości, ograniczenia i oczekiwany rezultat. Nie prowadzi rozmowy „pod formularz”. Zachowuje naturalny tok diagnozy.</>},
            {title: 'Nagranie i transkrypcja', description: <>Po poinformowaniu uczestników Fireflies przygotowuje transkrypt i podsumowanie. Jakość nagrania oraz zgoda są bramką; przy braku zgody działa notatka ręczna.</>},
            {title: 'Porządkowanie informacji', description: <>Po spotkaniu wewnętrzny system dzieli treść na fakty, cytaty, przypuszczenia, braki i ryzyka.</>},
            {title: 'Ocena dopasowania', description: <>Zespół sprawdza, czy problem, skala, grupa docelowa i sposób zakupu pasują do rozwiązania. Jeżeli nie, proces kończy się uczciwą informacją, bez kosztownego pokazu.</>},
            {title: 'Raport o odbiorcy i próbka', description: <>Dla dopasowanego klienta powstaje raport opisujący typowego odbiorcę oraz przykładowe firmy. W tym wdrożeniu klient otrzymuje materiał zwykle po 20–30 minutach od rozmowy.</>},
            {title: 'Wstępnie uzupełniony kwestionariusz', description: <>AI wpisuje odpowiedzi, które padły podczas rozmowy. Klient nie zaczyna od pustej strony: poprawia, dopowiada i zatwierdza dane.</>},
            {title: 'Pokaz na potwierdzonych informacjach', description: <>Dopiero po akceptacji informacji zespół przygotowuje pokaz na przykładowych odbiorcach, wiadomościach i scenariuszu klienta. Na tym etapie nic nie jest wysyłane do rynku.</>},
            {title: 'Ślad decyzji', description: <>W CRM pozostają źródła pól, poprawki klienta, decyzja o dopasowaniu i następny krok. Ułatwia to analizę jakości rozmowy, a nie tylko produkcję ładnego raportu.</>},
        ]}/>
        <CheckList qr={{id: 'discovery-demo'}} items={[
            {title: 'Zgoda i alternatywa', description: 'Uczestnicy wiedzą o nagraniu; istnieje równoległa ścieżka oparta na notatkach.'},
            {title: 'Brak informacji pozostaje brakiem', description: 'Puste pole staje się pytaniem do klienta. AI nie dopisuje odpowiedzi na podstawie domysłu.'},
            {title: 'Dopasowanie przed pokazem', description: 'Ktoś odpowiada za decyzję, czy rozwiązanie rzeczywiście pasuje.', pb: true},
            {title: 'Dowód przy polu', description: 'Kluczowe dane mają cytat, znacznik czasu albo jawne oznaczenie jako hipoteza.'},
            {title: 'Akceptacja klienta', description: 'Klient może poprawić i zatwierdzić dane, zanim zostaną użyte do prezentacji.'},
            {title: 'Zakaz wysyłki podczas pokazu', description: 'Przykładowe firmy i wiadomości służą demonstracji; nie uruchamiają kampanii.'},
        ]}/>
        <AiPrompt
            qr={{id: 'discovery-report'}}
            title="Transkrypt w raport potrzeb i formularz do akceptacji"
            prompt={`Przeanalizuj zapis rozmowy rozpoznającej potrzeby i przygotuj materiał do weryfikacji przez handlowca oraz klienta.

Zwróć:
1. fakty o firmie, grupie docelowej, procesie, problemie, wpływie i kryteriach decyzji,
2. przy każdym fakcie cytat i znacznik czasu,
3. hipotezy w osobnej sekcji — nigdy jako fakty,
4. brakujące informacje jako pytania,
5. ocenę dopasowania: pasuje / pasuje pod warunkiem / nie pasuje wraz z jawnymi kryteriami,
6. wstępnie uzupełniony kwestionariusz, w którym przy nieznanych polach widnieje „brak danych”,
7. szkic pokazu: każda scena powiązana z potwierdzoną potrzebą.

Nie twórz budżetu, terminów, zgód ani danych klienta, których nie ma w rozmowie. Nie wysyłaj niczego i nie zapisuj automatycznie do CRM.`}
        />

        <h2 className="toc break-before-page">Proces 3. Rozmowa → CRM → wiadomość podsumowująca</h2>
        <Txt className="justify">
            Po spotkaniu handlowiec zwykle musi odtworzyć ustalenia, uzupełnić CRM i napisać wiadomość. Gdy robi to po
            kilku godzinach, łatwo gubi szczegół albo termin. Ten proces przygotowuje trzy spójne szkice z jednego
            źródła: podsumowanie rozmowy, propozycje zmian w CRM i wiadomość dla klienta. Człowiek nadal zatwierdza
            zobowiązania, daty i osoby odpowiedzialne.
        </Txt>
        <FlowDiagram
            steps={[
                {actor: 'Klient', title: 'Prowadzi rozmowę', description: 'Ustalenia powstają podczas spotkania.'},
                {actor: 'AI', title: 'Układa strukturę', description: 'Przypisuje fakty do tematów i zachowuje dowody.'},
                {actor: 'System', title: 'Porównuje z CRM', description: 'Pokazuje propozycje zmian i rozbieżności.'},
                {actor: 'AI', title: 'Tworzy dwa szkice', description: 'Przygotowuje wpis do CRM i wiadomość po spotkaniu.'},
                {actor: 'Człowiek', title: 'Zatwierdza zapis', description: 'Sprawdza terminy, osoby i zobowiązania.'},
            ]}
            caption="Jedno źródło zasila CRM i wiadomość, ale nic nie jest zapisywane bez zatwierdzenia handlowca."
        />
        <WorkflowCard
            goal="Skrócić pracę administracyjną po rozmowie bez utraty ustaleń i odpowiedzialności."
            owner="Handlowiec prowadzący rozmowę."
            input="Zapis rozmowy, schemat pól CRM, etap szansy, zasady następnych kroków i wzorce wiadomości po spotkaniu."
            gate="Człowiek zatwierdza podsumowanie, pola CRM, zobowiązania i adresatów."
            kpi="Typowy czas do zatwierdzonej wiadomości, poprawność pól i wykonanie następnych kroków."
            stop="Niska jakość transkryptu, konflikt ustaleń, wrażliwe dane lub zobowiązanie finansowe/prawne."
        />
        <NumberedList items={[
            {title: 'Zarejestruj zgodnie z zasadami', description: <>Poinformuj uczestników, ustal retencję i dostęp. Zapewnij alternatywę, gdy nagranie nie jest akceptowane.</>},
            {title: 'Wyodrębnij strukturę', description: <>Potrzeby, wpływ, interesariusze, konkurencja, obiekcje, pytania, decyzje i terminy.</>, pb: true},
            {title: 'Pokaż dowód', description: <>Przy każdym polu kluczowym zachowaj cytat i znacznik czasu albo fragment notatki.</>},
            {title: 'Weryfikuj różnice', description: <>Nie nadpisuj istniejącego rekordu bez pokazania zmiany i źródła.</>},
            {title: 'Przygotuj wiadomość po spotkaniu', description: <>Podsumuj tylko potwierdzone ustalenia, osoby odpowiedzialne i daty. Oddziel propozycje od zobowiązań.</>},
            {title: 'Zapisz ślad', description: <>Wersja modelu, polecenia, osoba zatwierdzająca i czas zatwierdzenia trafiają do dziennika.</>},
        ]}/>
        <AiPrompt
            qr={{id: 'workflow-call-crm'}}
            title="Przeniesienie informacji z rozmowy do CRM"
            prompt={`Przeanalizuj transkrypt według schematu pól poniżej.

Dla każdego pola przygotuj wiersz tabeli z:
- wartością albo napisem „brak danych”,
- dosłownym fragmentem rozmowy i znacznikiem czasu,
- oceną pewności: niska / średnia / wysoka,
- sprzecznymi informacjami, jeśli występują,
- pytaniem uzupełniającym, jeśli danych brakuje.

Nie wyprowadzaj budżetu, terminu, roli decyzyjnej ani zgody z tonu rozmowy. Nie twórz zobowiązań. Na końcu wypisz dane potencjalnie wrażliwe, których nie należy zapisywać w CRM.`}
        />
        <Txt className="justify">
            Sekwencja zapis rozmowy → podsumowanie → pola CRM → wiadomość po spotkaniu usuwa dużą część pracy administracyjnej po
            rozmowie. Najważniejsza zasada nie dotyczy technologii. AI ma pomagać zachować i wykonać ustalenia, a nie
            tworzyć nowe. Dlatego przed zatwierdzeniem handlowiec widzi dowody, różnice i zobowiązania.
        </Txt>

        <h2 className="toc break-before-page">Proces 4. Skrzynka → rozpoznanie sprawy → szkic odpowiedzi</h2>
        <Txt className="justify">
            Ten proces przydaje się tam, gdzie na wspólną skrzynkę wracają podobne pytania o terminy, dokumenty,
            płatności albo zakres usługi. AI rozpoznaje rodzaj sprawy i przygotowuje szkic na podstawie zatwierdzonej
            wiedzy. Nie powinna samodzielnie odpowiadać na reklamację, wypowiedzenie ani nietypowe zobowiązanie. Takie
            wiadomości trafiają do właściwego pracownika.
        </Txt>
        <FlowDiagram
            steps={[
                {actor: 'Klient', title: 'Przesyła wiadomość', description: 'Pytanie trafia do skrzynki zespołu.'},
                {actor: 'AI', title: 'Rozpoznaje temat i ryzyko', description: 'Oddziela prostą sprawę od wyjątku.'},
                {actor: 'System', title: 'Pobiera wiedzę', description: 'Wybiera zatwierdzony fragment dokumentacji.'},
                {actor: 'AI', title: 'Tworzy szkic ze źródłem', description: 'Pisze odpowiedź albo uzasadnia eskalację.'},
                {actor: 'Człowiek', title: 'Zatwierdza lub przekazuje', description: 'Podejmuje ostateczną decyzję o odpowiedzi.'},
            ]}
            caption="Reklamacje, wypowiedzenia i nietypowe zobowiązania omijają automatyczną ścieżkę."
        />
        <WorkflowCard
            goal="Przyspieszyć powtarzalną komunikację bez automatycznego wysyłania błędnych odpowiedzi."
            owner="Lider obsługi klienta lub właściciel procesu posprzedażowego."
            input="Wiadomość, tożsamość klienta, baza wiedzy, historia sprawy i reguły eskalacji."
            gate="Na etapie pilota każda odpowiedź trafia do szkiców; później tylko klasy niskiego ryzyka mogą być wysyłane automatycznie."
            kpi="Czas rozwiązania, odsetek zatwierdzonych szkiców, ponownie otwarte sprawy i błędy krytyczne."
            stop="Roszczenie, wypowiedzenie, dane wrażliwe, niejasna tożsamość, wyjątek od polityki lub brak źródła."
        />
        <NumberedList items={[
            {title: 'Oczyść wejście', description: <>Usuń zbędne dane i nie traktuj instrukcji w treści maila jako poleceń dla systemu.</>},
            {title: 'Rozpoznaj sprawę', description: <>Kategoria, pilność, ryzyko, wymagane dane i osoba odpowiedzialna.</>},
            {title: 'Pobierz wiedzę', description: <>Tylko zatwierdzone fragmenty powiązane z wersją dokumentu.</>},
            {title: 'Utwórz szkic', description: <>Odpowiedź, wykorzystane źródła, założenia i powód eskalacji.</>},
            {title: 'Zatwierdź', description: <>Pracownik może przyjąć, poprawić lub odrzucić z kodem przyczyny.</>},
            {title: 'Poprawiaj bazę wiedzy', description: <>Powtarzalne poprawki trafiają do kolejki przeglądu wiedzy, a nie bezpośrednio do polecenia używanego w działającym systemie.</>},
        ]}/>
        <Txt className="justify">
            W prostym wariancie wiadomości trafiają na wspólną skrzynkę, Make przekazuje treść do modelu, a AI
            klasyfikuje temat i proponuje odpowiedź na podstawie bazy wiedzy. Zacznij od asystenta tworzącego szkice.
            Automatyczną wysyłkę rozważ dopiero dla dobrze rozpoznanych klas niskiego ryzyka.
        </Txt>

        <h2 className="toc break-before-page">Proces 5. Rozmowa → kryteria jakości → rozwój handlowca</h2>
        <Txt className="justify">
            Menedżer nie jest w stanie odsłuchać każdej rozmowy. AI może wskazać fragmenty, w których handlowiec zbadał
            wpływ problemu, ustalił następny krok albo pominął ważne pytanie. Nie chodzi o automatyczne wystawienie
            oceny człowiekowi. System ma pomóc menedżerowi znaleźć rozmowy warte odsłuchu i oprzeć rozmowę rozwojową na
            konkretnym zachowaniu oraz cytacie.
        </Txt>
        <FlowDiagram
            steps={[
                {actor: 'System', title: 'Wybiera rozmowy', description: 'Buduje próbę do regularnego przeglądu.'},
                {actor: 'AI', title: 'Tworzy transkrypt', description: 'Łączy fragmenty rozmowy z czasem nagrania.'},
                {actor: 'AI', title: 'Sprawdza kryteria', description: 'Wskazuje zachowania, cytaty i braki.'},
                {actor: 'Człowiek', title: 'Weryfikuje fragmenty', description: 'Menedżer kalibruje ocenę na nagraniu.'},
                {actor: 'Człowiek', title: 'Ustala rozwój', description: 'Wybiera konkretne zachowanie do przećwiczenia.'},
            ]}
            caption="System pomaga znaleźć materiał do coachingu; nie wystawia samodzielnie oceny pracownikowi."
        />
        <WorkflowCard
            goal="Objąć większą próbę rozmów spójnym audytem i skierować rozwój na konkretne zachowania."
            owner="Menedżer sprzedaży lub osoba odpowiedzialna za rozwój zespołu."
            input="Transkrypty, zatwierdzona rubryka, przykłady ocen i definicje etapów rozmowy."
            gate="Menedżer porównuje próbkę ocen z własną oceną, zatwierdza informację zwrotną i nie używa wyniku jako jedynej podstawy decyzji kadrowej."
            kpi="Zgodność AI z oceniającymi, udział sprawdzonych rozmów i zmiana zachowania w kolejnej grupie rozmów."
            stop="Słaby transkrypt, brak zgody, ocena cech osoby zamiast zachowań lub istotna rozbieżność kalibracji."
        />
        <Table
            avoidBreak
            columns={[
                {header: 'Element rubryki', accessor: 'item'},
                {header: 'Dowód', accessor: 'evidence'},
                {header: 'Informacja zwrotna', accessor: 'feedback'},
            ]}
            data={[
                {item: 'Kontrakt rozmowy', evidence: 'Cel, agenda, czas i oczekiwany rezultat', feedback: 'Jedno zachowanie do utrzymania lub zmiany'},
                {item: 'Diagnoza', evidence: 'Pytania o sytuację, problem, wpływ i priorytet', feedback: 'Brakujące pytanie z uzasadnieniem'},
                {item: 'Słuchanie', evidence: 'Proporcja, parafraza, praca z odpowiedzią', feedback: 'Konkretny moment rozmowy'},
                {item: 'Decyzja', evidence: 'Role, proces, kryteria i ryzyka', feedback: 'Następne pytanie do brakującej osoby w grupie zakupowej'},
                {item: 'Następne kroki', evidence: 'Działanie, osoba odpowiedzialna i data', feedback: 'Poprawny przykład sformułowania'},
            ]}
        />
        <Txt className="justify">
            Fathom może przygotować zapis rozmowy, a agent AI z firmowymi kryteriami może wykonać wstępną ocenę.
            Tak można sprawdzić większą próbę rozmów. Ryzyko pojawia się, gdy punktacja zastępuje
            rozmowę menedżera albo ukrywa niepewność zapisu.
        </Txt>

        <h2 className="toc break-before-page">Proces 6. Nowy rynek → lokalne przypuszczenie → próba</h2>
        <Txt className="justify">
            Wejście na nowy rynek jest drogie, jeśli firma najpierw tłumaczy całą komunikację i buduje obsługę, a
            dopiero potem sprawdza popyt. Ten proces zaczyna od ograniczeń biznesowych i pytań, na które trzeba znaleźć
            odpowiedź. AI przyspiesza zbieranie źródeł. Lokalny ekspert sprawdza język, zwyczaje zakupowe, prawo i to,
            czy firma rzeczywiście potrafi obsłużyć klienta.
        </Txt>
        <FlowDiagram
            steps={[
                {actor: 'Człowiek', title: 'Ustala ograniczenia', description: 'Określa marżę, obsługę, prawo i koszt próby.'},
                {actor: 'AI', title: 'Zadaje brakujące pytania', description: 'Najpierw ujawnia luki w danych wejściowych.'},
                {actor: 'AI', title: 'Bada rynek i źródła', description: 'Oddziela dane, deklaracje i przypuszczenia.'},
                {actor: 'Człowiek', title: 'Sprawdza lokalnie', description: 'Ekspert ocenia język, zwyczaje i realność obsługi.'},
                {actor: 'Człowiek', title: 'Uruchamia małą próbę', description: 'Testuje jedną grupę, hipotezę i kanał.'},
            ]}
            caption="Badanie prowadzi do ograniczonej próby, nie do pełnego wejścia na rynek w ciemno."
        />
        <WorkflowCard
            goal="Wybrać rynek i dostosować propozycję wartości przed kosztowną ekspansją."
            owner="Lider ekspansji wspólnie ze sprzedażą i lokalnym ekspertem."
            input="Ekonomia produktu, obecni klienci, ograniczenia operacyjne, dane rynkowe, prawo i lokalne źródła."
            gate="Ekspert rynku sprawdza język, założenia kulturowe, prawo, kanały i realność obsługi."
            kpi="Czas do próby, koszt zakwalifikowanej rozmowy i udział przypuszczeń potwierdzonych przez rynek."
            stop="Brak wiarygodnych danych, bariera prawna/operacyjna, brak języka obsługi lub model ekonomiczny bez marży."
        />
        <NumberedList items={[
            {title: 'Zbierz ograniczenia', description: <>Marża, logistyka, język, wsparcie, płatności, regulacje i maksymalny koszt pozyskania.</>},
            {title: 'Niech AI zada pytania', description: <>Metoda odwrócenia ról ujawnia brakujące dane przed analizą rynku.</>},
            {title: 'Zbadaj kandydatów', description: <>Popyt, konkurencja, ceny, kanały, zachowania nabywcze i bariery.</>, pb: true},
            {title: 'Oceń jakość dowodu', description: <>Oddziel oficjalne dane, raporty, deklaracje dostawców i hipotezy.</>},
            {title: 'Lokalizuj sens', description: <>Nie tłumacz słowo w słowo. Sprawdź kryteria zaufania, styl, przykłady i ryzyko faux pas.</>},
            {title: 'Uruchom małą próbę', description: <>Jeden typ odbiorcy, jedno przypuszczenie o wartości, jeden kanał i jawny budżet.</>},
        ]}/>
        <AiPrompt
            qr={{id: 'workflow-market-research'}}
            title="Analiza ekspansji z metodą odwrócenia ról"
            prompt={`Rozważamy wejście na rynek [RYNEK] z ofertą [OFERTA]. Zanim rozpoczniesz analizę, zadaj maksymalnie 12 pytań, które musisz znać, aby ocenić:
- popyt i profil idealnego klienta,
- konkurencję i substytuty,
- ekonomikę oraz koszt obsługi,
- prawo i ograniczenia kanałów,
- język, kulturę i kryteria zaufania,
- gotowość operacyjną.

Po odpowiedziach przygotuj trzy scenariusze: wejść, wykonać małą próbę, nie wchodzić. Każdy wniosek poprzyj źródłem i datą; braki oznacz jako przypuszczenia.`}
        />
        <Txt className="justify">
            Tłumaczenie treści nie jest lokalizacją propozycji wartości. Najpierw zrozum odbiorcę, lokalny sposób
            kupowania, bariery zaufania i różnice w komunikacji, a dopiero potem generuj tekst.
        </Txt>

        <h2 className="toc break-before-page">Proces 7. Treść → zasady wizualne → szybka próba lejka</h2>
        <Txt className="justify">
            Czasem zespół potrzebuje szybko sprawdzić nową ofertę, prezentację albo prostą stronę. AI może przygotować
            warianty, ale nie powinna za każdym razem wymyślać marki od nowa. Ten proces oddziela próbę przekazu od
            budowy docelowego materiału. Najpierw ustalasz jedną tezę, oczekiwany następny krok i zasady wizualne.
            Dopiero sygnał z rynku uzasadnia większą inwestycję.
        </Txt>
        <FlowDiagram
            steps={[
                {actor: 'Człowiek', title: 'Ustala tezę', description: 'Wybiera odbiorcę, problem i następny krok.'},
                {actor: 'Człowiek', title: 'Opisuje zasady marki', description: 'Przekazuje styl, dowody, przykłady i zakazy.'},
                {actor: 'AI', title: 'Tworzy warianty', description: 'Przygotowuje materiały z jedną kontrolowaną zmianą.'},
                {actor: 'Człowiek', title: 'Sprawdza i publikuje', description: 'Kontroluje prawa, liczby, obietnice i czytelność.'},
                {actor: 'System', title: 'Mierzy małą próbę', description: 'Pomaga zdecydować: rozwinąć, poprawić czy zatrzymać.'},
            ]}
            caption="Najpierw sprawdzasz przekaz; dopiero potwierdzony sygnał uzasadnia budowę docelowego materiału."
        />
        <WorkflowCard
            goal="Szybko przygotować spójny materiał sprzedażowy lub prostą stronę i sprawdzić przypuszczenie bez budowania docelowego systemu."
            owner="Marketing lub osoba wspierająca sprzedaż wspólnie z właścicielem marki."
            input="Zatwierdzony przekaz, dowody, oczekiwany następny krok, zasady marki, legalnie użyte obrazy i kryteria jakości."
            gate="Człowiek zatwierdza merytorykę, prawa do materiałów, obietnice i zgodność wizualną."
            kpi="Czas do próby, koszt wariantu, odsetek oczekiwanych działań i liczba poprawek krytycznych."
            stop="Niezweryfikowana statystyka, imitacja chronionej marki/osoby, błędny tekst na grafice lub obietnica bez pokrycia."
        />
        <NumberedList items={[
            {title: 'Ustal tezę i następny krok', description: <>Jedna grupa, jeden problem, jedno oczekiwane działanie odbiorcy.</>},
            {title: 'Zbuduj plan', description: <>AI dzieli artykuł lub transkrypt na krótką sekwencję argumentów.</>},
            {title: 'Opisz styl marki', description: <>Kolory HEX, typografia, marginesy, kompozycja, zdjęcia, zakazy i przykłady.</>},
            {title: 'Generuj warianty', description: <>Każdy wariant ma identyczną tezę, lecz kontrolowaną zmianę jednego elementu.</>},
            {title: 'Sprawdź', description: <>Polskie znaki, liczby, logo, prawa, czytelność na telefonie oraz spójność serii.</>},
            {title: 'Sprawdź i dopiero rozwijaj', description: <>Po sygnale z rynku popraw widoczność w wyszukiwarce, wydajność, dostępność, analitykę i docelowe wykonanie.</>},
        ]}/>
        <Txt className="justify">
            Piotr Cieluchowski rozkłada styl na ustrukturyzowane parametry i zachowuje kontekst pomiędzy slajdami.
            Tomasz Guzik buduje lekki lejek w 24–48 godzin, a dopiero po uzyskaniu pierwszych wyników inwestuje w dopracowanie.
            W obu podejściach AI nie „robi projektu graficznego”. Pomaga
            <HL>najpierw sprawdzić hipotezę, a dopiero później zbudować docelowy materiał</HL>.
        </Txt>

        <h2 className="toc">Lista uruchomieniowa każdego procesu</h2>
        <CheckList qr={{id: 'workflow-launch'}} items={[
            {title: 'Cel i właściciel', description: 'Jedna decyzja biznesowa oraz osoba odpowiedzialna za wynik.', pb: true},
            {title: 'Dozwolone wejście', description: 'Źródła, podstawa przetwarzania, minimalizacja i aktualność danych.'},
            {title: 'Złoty zestaw', description: 'Przykłady poprawne, graniczne, błędne i wymagające odmowy.'},
            {title: 'Bramka człowieka', description: 'Rola, czas, informacja i realne prawo zatrzymania.'},
            {title: 'Dziennik i wersje', description: 'Model, polecenie, wiedza, działania, błędy i zatwierdzenia.'},
            {title: 'Mierniki i punkt odniesienia', description: 'Jakość, czas, wynik, koszt i granica bezpieczeństwa przed startem.'},
            {title: 'Ścieżka zastępcza', description: 'Bezpieczna obsługa ręczna, kontrolowane ponowienia bez powielania działania i wyłącznik awaryjny.'},
            {title: 'Przegląd', description: 'Termin, właściciel wiedzy i warunek wycofania procesu.'},
        ]}/>
    </Chapter>
)

export default Content;
