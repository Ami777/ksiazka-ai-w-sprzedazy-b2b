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
            {field: 'KPI główny', value: kpi},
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

        <h2 className="toc">Proces 1. Sygnał → research → wiadomość</h2>
        <WorkflowCard
            goal="Przygotować trafną hipotezę kontaktu dla wybranego konta bez masowej pseudo-personalizacji."
            owner="SDR/BDR lub handlowiec odpowiedzialny za konto."
            input="Zatwierdzona lista kont, ICP, oferta, publiczne źródła i dozwolone dane."
            gate="Człowiek zatwierdza fakt, hipotezę problemu, odbiorcę, kanał i treść przed wysyłką."
            kpi="Positive reply rate w porównywalnej kohorcie oraz czas do zatwierdzonego szkicu."
            stop="Brak wiarygodnego sygnału, brak podstawy kontaktu, niepewna tożsamość lub treść wymagająca obietnicy bez pokrycia."
        />
        <PB/>
        <NumberedList items={[
            {title: 'Wybierz konto', description: <>Zaczynaj od ICP i sygnału zmiany, nie od największej możliwej bazy.</>},
            {title: 'Zbierz fakty', description: <>Przeszukaj stronę firmy, raporty, ogłoszenia, komunikaty i wiarygodne media. Zachowaj link oraz datę.</>},
            {title: 'Oddziel hipotezę', description: <>Model ma oznaczyć, co wie, co wnioskuje i czego nie wie.</>},
            {title: 'Zaproponuj kąty rozmowy', description: <>Problem, możliwość albo insight — maksymalnie trzy, każdy powiązany z sygnałem.</>},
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
            konta i mierz nie tylko czas, lecz także positive reply oraz kwalifikowane rozmowy.
        </Sidenote>

        <PB/>
        <h2 className="toc">Proces 2. Discovery → raport potrzeb → demo</h2>
        <Fig src="/editorial-workflow-workshop.png" screen>
            Cały zespół powinien widzieć wejście, decyzje, bramki i wyjątki procesu.
        </Fig>
        <Sidenote>
            W działającym wdrożeniu ten proces łączy Google Meet, Fireflies, wewnętrzny system raportowy i formularz
            klienta. Nazwy aplikacji są wymienne. Liczy się kolejność sprawdzania informacji i zasada, że demo nie powstaje przed
            potwierdzeniem dopasowania.
        </Sidenote>
        <WorkflowCard
            goal="Zamienić rozmowę discovery w sprawdzony obraz potrzeb, raport dla klienta i demo odpowiadające priorytetom."
            owner="Account Executive wspólnie z konsultantem rozwiązania."
            input="Nagranie lub notatki za zgodą, kryteria discovery, informacje klienta, katalog możliwości produktu."
            gate="Handlowiec zatwierdza fakty i cytaty; klient potwierdza kluczowe potrzeby przed budową demo."
            kpi="Czas od rozmowy do raportu, udział poprawionych pól i odsetek zakwalifikowanych tematów przechodzących do demo."
            stop="Brak zgody na przetwarzanie, sprzeczne informacje, niepotwierdzona potrzeba albo demo wymagające fikcyjnych danych klienta."
        />
        <NumberedList items={[
            {title: 'Rozmowa discovery', description: <>Handlowiec bada potrzeby, obecny proces, ICP, propozycję wartości, ograniczenia i oczekiwany rezultat. Nie prowadzi rozmowy „pod formularz”. Zachowuje naturalny tok diagnozy.</>},
            {title: 'Nagranie i transkrypcja', description: <>Po poinformowaniu uczestników Fireflies przygotowuje transkrypt i podsumowanie. Jakość nagrania oraz zgoda są bramką; przy braku zgody działa notatka ręczna.</>},
            {title: 'Ekstrakcja do schematu', description: <>Wewnętrzny system automatycznie po spotkaniu dzieli treść na fakty, cytaty, hipotezy, luki i ryzyka.</>},
            {title: 'Ocena dopasowania', description: <>Zespół sprawdza, czy problem, skala, grupa docelowa i sposób zakupu pasują do rozwiązania. Jeżeli nie, proces kończy się uczciwą informacją, bez kosztownego demo.</>},
            {title: 'Raport persony i próbka', description: <>Dla dopasowanego klienta powstaje raport opisujący personę oraz przykładowe leady. W tym wdrożeniu klient otrzymuje materiał zwykle po 20–30 minutach od rozmowy.</>},
            {title: 'Wstępnie uzupełniony kwestionariusz', description: <>AI wpisuje odpowiedzi, które padły podczas rozmowy. Klient nie zaczyna od pustej strony: poprawia, dopowiada i zatwierdza dane.</>},
            {title: 'Demo na potwierdzonym kontekście', description: <>Dopiero po akceptacji informacji zespół przygotowuje demonstrację na przykładowych odbiorcach, wiadomościach i scenariuszu klienta. Na etapie demo nic nie jest wysyłane do rynku.</>},
            {title: 'Ślad decyzji', description: <>W CRM pozostają źródła pól, poprawki klienta, decyzja fit/no-fit i następny krok. Ułatwia to analizę jakości discovery, a nie tylko produkcję ładnego raportu.</>},
        ]}/>
        <CheckList qr={{id: 'discovery-demo'}} items={[
            {title: 'Zgoda i alternatywa', description: 'Uczestnicy wiedzą o nagraniu; istnieje równoległa ścieżka oparta na notatkach.'},
            {title: 'Schemat z wartością null', description: 'Brakująca informacja staje się pytaniem do klienta, nie uzupełnieniem modelu.'},
            {title: 'Fit przed demo', description: 'Ktoś odpowiada za decyzję, czy rozwiązanie rzeczywiście pasuje.', pb: true},
            {title: 'Dowód przy polu', description: 'Kluczowe dane mają cytat, znacznik czasu albo jawne oznaczenie jako hipoteza.'},
            {title: 'Akceptacja klienta', description: 'Klient może poprawić i zatwierdzić dane, zanim zostaną użyte do prezentacji.'},
            {title: 'Zakaz wysyłki z demo', description: 'Przykładowe leady i wiadomości służą demonstracji; nie uruchamiają kampanii.'},
        ]}/>
        <AiPrompt
            qr={{id: 'discovery-report'}}
            title="Transkrypt w raport potrzeb i formularz do akceptacji"
            prompt={`Przeanalizuj transkrypt rozmowy discovery i przygotuj materiał do weryfikacji przez handlowca oraz klienta.

Zwróć:
1. fakty o firmie, grupie docelowej, procesie, problemie, wpływie i kryteriach decyzji,
2. przy każdym fakcie cytat i znacznik czasu,
3. hipotezy w osobnej sekcji — nigdy jako fakty,
4. brakujące informacje jako pytania,
5. ocenę dopasowania: fit / warunkowy fit / no-fit wraz z jawnymi kryteriami,
6. wstępnie uzupełniony kwestionariusz, w którym nieznane pola mają wartość null,
7. szkic demo: każda scena powiązana z potwierdzoną potrzebą.

Nie twórz budżetu, terminów, zgód ani danych klienta, których nie ma w rozmowie. Nie wysyłaj niczego i nie zapisuj automatycznie do CRM.`}
        />

        <PB/>
        <h2 className="toc">Proces 3. Rozmowa → CRM → follow-up</h2>
        <WorkflowCard
            goal="Skrócić pracę administracyjną po rozmowie bez utraty ustaleń i odpowiedzialności."
            owner="Handlowiec prowadzący rozmowę."
            input="Transkrypt, schemat pól CRM, etap szansy, zasady next steps i wzorce follow-upu."
            gate="Człowiek zatwierdza podsumowanie, pola CRM, zobowiązania i adresatów."
            kpi="Mediana czasu do zatwierdzonego follow-upu, field accuracy i wykonane next steps."
            stop="Niska jakość transkryptu, konflikt ustaleń, wrażliwe dane lub zobowiązanie finansowe/prawne."
        />
        <NumberedList items={[
            {title: 'Zarejestruj zgodnie z zasadami', description: <>Poinformuj uczestników, ustal retencję i dostęp. Zapewnij alternatywę, gdy nagranie nie jest akceptowane.</>},
            {title: 'Wyodrębnij strukturę', description: <>Potrzeby, wpływ, interesariusze, konkurencja, obiekcje, pytania, decyzje i terminy.</>, pb: true},
            {title: 'Pokaż dowód', description: <>Przy każdym polu kluczowym zachowaj cytat i znacznik czasu albo fragment notatki.</>},
            {title: 'Waliduj różnice', description: <>Nie nadpisuj istniejącego rekordu bez pokazania zmiany i źródła.</>},
            {title: 'Generuj follow-up', description: <>Podsumuj tylko potwierdzone ustalenia, właścicieli i daty. Oddziel propozycje od zobowiązań.</>},
            {title: 'Zapisz ślad', description: <>Wersja modelu, promptu, akceptujący i czas zatwierdzenia trafiają do logu.</>},
        ]}/>
        <AiPrompt
            qr={{id: 'workflow-call-crm'}}
            title="Ekstrakcja rozmowy do CRM"
            prompt={`Przeanalizuj transkrypt według schematu pól poniżej.

Dla każdego pola zwróć JSON z:
- value: wartość albo null,
- evidence: dosłowny fragment i znacznik czasu,
- confidence: low / medium / high,
- conflict: sprzeczne informacje,
- follow_up_question: pytanie, jeśli danych brakuje.

Nie wyprowadzaj budżetu, terminu, roli decyzyjnej ani zgody z tonu rozmowy. Nie twórz zobowiązań. Na końcu wypisz dane potencjalnie wrażliwe, których nie należy zapisywać w CRM.`}
        />
        <Txt className="justify">
            Sekwencja transkrypcja → podsumowanie → pola CRM → follow-up usuwa dużą część pracy administracyjnej po
            rozmowie. Najważniejsza zasada nie dotyczy technologii. AI ma pomagać zachować i wykonać ustalenia, a nie
            tworzyć nowe. Dlatego przed zatwierdzeniem handlowiec widzi dowody, różnice i zobowiązania.
        </Txt>

        <h2 className="toc">Proces 4. Skrzynka → klasyfikacja → szkic odpowiedzi</h2>
        <WorkflowCard
            goal="Przyspieszyć powtarzalną komunikację bez automatycznego wysyłania błędnych odpowiedzi."
            owner="Lider obsługi klienta lub właściciel procesu posprzedażowego."
            input="Wiadomość, tożsamość klienta, baza wiedzy, historia sprawy i reguły eskalacji."
            gate="Na etapie pilota każda odpowiedź trafia do szkiców; później tylko klasy niskiego ryzyka mogą być wysyłane automatycznie."
            kpi="Czas rozwiązania, acceptance rate szkiców, reopen rate i błędy krytyczne."
            stop="Roszczenie, wypowiedzenie, dane wrażliwe, niejasna tożsamość, wyjątek od polityki lub brak źródła."
        />
        <NumberedList items={[
            {title: 'Oczyść wejście', description: <>Usuń zbędne dane i nie traktuj instrukcji w treści maila jako poleceń dla systemu.</>},
            {title: 'Klasyfikuj', description: <>Kategoria, pilność, ryzyko, wymagane dane i docelowy właściciel.</>},
            {title: 'Pobierz wiedzę', description: <>Tylko zatwierdzone fragmenty powiązane z wersją dokumentu.</>},
            {title: 'Utwórz szkic', description: <>Odpowiedź, wykorzystane źródła, założenia i powód eskalacji.</>},
            {title: 'Zatwierdź', description: <>Pracownik może przyjąć, poprawić lub odrzucić z kodem przyczyny.</>},
            {title: 'Ucz bazę', description: <>Powtarzalne poprawki trafiają do kolejki przeglądu wiedzy, nie bezpośrednio do promptu produkcyjnego.</>},
        ]}/>
        <Txt className="justify">
            W prostym wariancie wiadomości trafiają na wspólną skrzynkę, Make przekazuje treść do modelu, a AI
            klasyfikuje temat i proponuje odpowiedź na podstawie bazy wiedzy. Zacznij od asystenta tworzącego szkice.
            Automatyczną wysyłkę rozważ dopiero dla dobrze rozpoznanych klas niskiego ryzyka.
        </Txt>

        <h2 className="toc">Proces 5. Rozmowa → kryteria jakości → coaching</h2>
        <WorkflowCard
            goal="Objąć większą próbę rozmów spójnym audytem i skierować coaching na konkretne zachowania."
            owner="Sales manager lub sales enablement."
            input="Transkrypty, zatwierdzona rubryka, przykłady ocen i definicje etapów rozmowy."
            gate="Manager kalibruje próbkę ocen, zatwierdza feedback i nie używa wyniku jako jedynej podstawy decyzji kadrowej."
            kpi="Zgodność AI z oceniającymi, pokrycie audytem i zmiana zachowania w kolejnej kohorcie rozmów."
            stop="Słaby transkrypt, brak zgody, ocena cech osoby zamiast zachowań lub istotna rozbieżność kalibracji."
        />
        <Table
            columns={[
                {header: 'Element rubryki', accessor: 'item'},
                {header: 'Dowód', accessor: 'evidence'},
                {header: 'Feedback', accessor: 'feedback'},
            ]}
            data={[
                {item: 'Kontrakt rozmowy', evidence: 'Cel, agenda, czas i oczekiwany rezultat', feedback: 'Jedno zachowanie do utrzymania lub zmiany'},
                {item: 'Diagnoza', evidence: 'Pytania o sytuację, problem, wpływ i priorytet', feedback: 'Brakujące pytanie z uzasadnieniem'},
                {item: 'Słuchanie', evidence: 'Proporcja, parafraza, praca z odpowiedzią', feedback: 'Konkretny moment rozmowy'},
                {item: 'Decyzja', evidence: 'Role, proces, kryteria i ryzyka', feedback: 'Następne pytanie do multi-threadingu'},
                {item: 'Next steps', evidence: 'Działanie, właściciel i data', feedback: 'Poprawny przykład sformułowania'},
            ]}
        />
        <Txt className="justify">
            Fathom może przygotować transkrypcję, a dedykowany agent z firmowym skryptem — wstępną ocenę rozmowy.
            Tak można sprawdzić większą próbę rozmów. Ryzyko pojawia się, gdy punktacja zastępuje
            rozmowę managera albo ukrywa niepewność transkryptu.
        </Txt>

        <h2 className="toc">Proces 6. Nowy rynek → lokalna hipoteza → test</h2>
        <WorkflowCard
            goal="Wybrać rynek i dostosować propozycję wartości przed kosztowną ekspansją."
            owner="Lider ekspansji wspólnie ze sprzedażą i lokalnym ekspertem."
            input="Ekonomia produktu, obecni klienci, ograniczenia operacyjne, dane rynkowe, prawo i lokalne źródła."
            gate="Ekspert rynku sprawdza język, założenia kulturowe, prawo, kanały i realność obsługi."
            kpi="Czas do testu, koszt kwalifikowanej rozmowy i udział hipotez potwierdzonych przez rynek."
            stop="Brak wiarygodnych danych, bariera prawna/operacyjna, brak języka obsługi lub model ekonomiczny bez marży."
        />
        <NumberedList items={[
            {title: 'Zbierz ograniczenia', description: <>Marża, logistyka, język, wsparcie, płatności, regulacje i maksymalny koszt pozyskania.</>},
            {title: 'Niech AI zada pytania', description: <>Metoda odwrócenia ról ujawnia brakujące dane przed researchem.</>},
            {title: 'Zbadaj kandydatów', description: <>Popyt, konkurencja, ceny, kanały, zachowania nabywcze i bariery.</>, pb: true},
            {title: 'Oceń jakość dowodu', description: <>Oddziel oficjalne dane, raporty, deklaracje dostawców i hipotezy.</>},
            {title: 'Lokalizuj sens', description: <>Nie tłumacz słowo w słowo. Sprawdź kryteria zaufania, styl, przykłady i ryzyko faux pas.</>},
            {title: 'Uruchom mały test', description: <>Jedna persona, jedna hipoteza wartości, jeden kanał i jawny budżet.</>},
        ]}/>
        <AiPrompt
            qr={{id: 'workflow-market-research'}}
            title="Research ekspansji z metodą odwrócenia ról"
            prompt={`Rozważamy wejście na rynek [RYNEK] z ofertą [OFERTA]. Zanim wykonasz research, zadaj maksymalnie 12 pytań, które musisz znać, aby ocenić:
- popyt i ICP,
- konkurencję i substytuty,
- ekonomikę oraz koszt obsługi,
- prawo i ograniczenia kanałów,
- język, kulturę i kryteria zaufania,
- gotowość operacyjną.

Po odpowiedziach przygotuj trzy scenariusze: wejść, wykonać mały test, nie wchodzić. Każdy wniosek poprzyj źródłem i datą; braki oznacz jako hipotezy.`}
        />
        <Txt className="justify">
            Tłumaczenie treści nie jest lokalizacją propozycji wartości. Najpierw zrozum odbiorcę, lokalny sposób
            kupowania, bariery zaufania i różnice w komunikacji, a dopiero potem generuj tekst.
        </Txt>

        <h2 className="toc break-before-page">Proces 7. Treść → system wizualny → szybki test lejka</h2>
        <WorkflowCard
            goal="Szybko przygotować spójny materiał sprzedażowy lub landing page i sprawdzić hipotezę bez budowania finalnego systemu."
            owner="Marketing/sales enablement z właścicielem marki."
            input="Zatwierdzony przekaz, dowody, CTA, zasady marki, legalnie użyte obrazy i kryteria jakości."
            gate="Człowiek zatwierdza merytorykę, prawa do materiałów, obietnice i zgodność wizualną."
            kpi="Czas do testu, koszt wariantu, conversion rate i liczba poprawek krytycznych."
            stop="Niezweryfikowana statystyka, imitacja chronionej marki/osoby, błędny tekst na grafice lub obietnica bez pokrycia."
        />
        <NumberedList items={[
            {title: 'Ustal tezę i CTA', description: <>Jedna grupa, jeden problem, jeden oczekiwany następny krok.</>},
            {title: 'Zbuduj plan', description: <>AI dzieli artykuł lub transkrypt na krótką sekwencję argumentów.</>},
            {title: 'Opisz styl marki', description: <>Kolory HEX, typografia, marginesy, kompozycja, zdjęcia, zakazy i przykłady.</>},
            {title: 'Generuj warianty', description: <>Każdy wariant ma identyczną tezę, lecz kontrolowaną zmianę jednego elementu.</>},
            {title: 'Sprawdź', description: <>Polskie znaki, liczby, logo, prawa, czytelność na telefonie oraz spójność serii.</>},
            {title: 'Waliduj i dopiero utwardzaj', description: <>Po sygnale z rynku popraw SEO, wydajność, dostępność, analitykę i docelową implementację.</>},
        ]}/>
        <Txt className="justify">
            Piotr Cieluchowski rozkłada styl na ustrukturyzowane parametry i zachowuje kontekst pomiędzy slajdami.
            Tomasz Guzik buduje lekki lejek w 24–48 godzin, a dopiero po uzyskaniu trakcji inwestuje w perfekcję.
            W obu podejściach AI nie „robi designu”. Pomaga
            <HL>najpierw sprawdzić hipotezę, a dopiero później zbudować docelowy materiał</HL>.
        </Txt>

        <h2 className="toc">Lista uruchomieniowa każdego procesu</h2>
        <CheckList qr={{id: 'workflow-launch'}} items={[
            {title: 'Cel i właściciel', description: 'Jedna decyzja biznesowa oraz osoba odpowiedzialna za wynik.', pb: true},
            {title: 'Dozwolone wejście', description: 'Źródła, podstawa przetwarzania, minimalizacja i aktualność danych.'},
            {title: 'Złoty zestaw', description: 'Przykłady poprawne, graniczne, błędne i wymagające odmowy.'},
            {title: 'Bramka człowieka', description: 'Rola, czas, informacja i realne prawo zatrzymania.'},
            {title: 'Logi i wersje', description: 'Model, prompt, wiedza, akcje, błędy i akceptacje.'},
            {title: 'KPI i baseline', description: 'Jakość, czas, wynik, koszt i guardrail przed startem.'},
            {title: 'Ścieżka zastępcza', description: 'Bezpieczna obsługa ręczna, ponowienia, idempotencja i wyłącznik awaryjny.'},
            {title: 'Przegląd', description: 'Termin, właściciel wiedzy i warunek wycofania procesu.'},
        ]}/>
    </Chapter>
)

export default Content;
