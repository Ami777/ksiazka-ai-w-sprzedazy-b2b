import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {AdoptionBars, EvidenceLadder} from "./parts/BookVisuals.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Case study i statystyki',
            subtitle: 'Co naprawdę wiemy, co tylko deklarujemy i jak nie zgubić ograniczeń dowodu.',
        }}
        colorSchema={{accent: '#344b7a', textOnAccent: '#ffffff', lightBg: '#e7ecf7'}}
    >
        <h2 className="toc">Rynek: szeroka adopcja, płytka dojrzałość</h2>
        <Txt className="justify">
            Stanford AI Index 2026 podaje, że 88% badanych organizacji używało AI, a 70% generatywnej AI w co najmniej
            jednej funkcji. Jednocześnie wykorzystanie agentów w większości funkcji biznesowych pozostawało na poziomie
            jednocyfrowym. Obraz sprzedaży jest podobny: w badaniu LinkedIn i Ipsos 88% z 1250 specjalistów B2B
            deklarowało użycie AI przynajmniej raz w tygodniu, a 56% codziennie. <HL>To dowód powszechności, nie dowód
            rentowności</HL>.
        </Txt>
        <AdoptionBars/>
        <Table
            columns={[
                {header: 'Liczba', accessor: 'number'},
                {header: 'Co opisuje', accessor: 'meaning'},
                {header: 'Czego nie dowodzi', accessor: 'limit'},
            ]}
            data={[
                {number: '21%', meaning: 'Liderzy komercyjni deklarujący pełne wdrożenie genAI w B2B buying/selling — McKinsey 2024', limit: 'Że wdrożenie było skuteczne lub pełne według jednej definicji'},
                {number: '22%', meaning: 'Liderzy deklarujący pilotaże wybranych use case’ów — McKinsey 2024', limit: 'Że pilotaże weszły do produkcji'},
                {number: '28%', meaning: 'Deklarowany wzrost response rate przy personalizacji — LinkedIn/Ipsos 2025', limit: 'Przyczynowości i powtarzalności w Twoim segmencie'},
                {number: '1 tydzień', meaning: 'Deklarowane średnie skrócenie cyklu przy automatyzacji CRM — LinkedIn/Ipsos 2025', limit: 'Identycznego efektu dla każdego cyklu i CRM'},
                {number: '85%', meaning: 'Użytkownicy agentów mówiący, że AI uwalnia ich do pracy o większej wartości — Salesforce 2026', limit: 'Rzeczywistej liczby odzyskanych godzin i wpływu na przychód'},
                {number: '28%', meaning: 'Część tygodnia sprzedawcy przeznaczana na faktyczną sprzedaż — Salesforce, State of Sales 2023', limit: 'Że pozostałe 72% można lub należy automatyzować'},
                {number: '8×', meaning: 'Wyższa konwersja przy reakcji na inbound w pierwszych 5 minutach — InsideSales 2021', limit: 'Efektu w cold outboundzie; raport dostawcy nie opisuje każdej branży'},
                {number: '1 na 4', meaning: 'Stanowiska potencjalnie eksponowane na genAI — ILO–NASK 2025', limit: 'Że jedno na cztery stanowiska zniknie; raport wskazuje raczej transformację zadań'},
            ]}
        />
        <EvidenceLadder/>

        <h2 className="toc">Case 1. Od researchu do outboundu</h2>
        <Txt className="justify">
            Jarosław Kałasz opisuje pipeline łączący dane o firmie, model językowy oraz automatyzację. W jego
            doświadczeniu przygotowanie wiadomości skróciło się z około 15 minut do 2–3 minut, a możliwy wolumen wzrósł
            3–5 razy. Najbardziej transferowalny element nie jest liczbą, lecz kolejnością: ręcznie uzyskać dobry wynik,
            zrozumieć kontekst, zbudować bibliotekę przypadków, dopiero potem automatyzować.
        </Txt>
        <Sidenote>
            Brakuje opisu próby, okresu, segmentów, kosztu, delivery rate i grupy porównawczej. Własny pilot powinien
            mierzyć positive reply i qualified meetings, aby większy wolumen nie maskował gorszej jakości.
        </Sidenote>

        <h2 className="toc">Case 2. Skrzynka jako kolejka kontrolowanych draftów</h2>
        <Txt className="justify">
            Katarzyna Gorzędowska zaczęła od powtarzalnych pytań klientów i najemców. Wiadomość jest klasyfikowana, a
            odpowiedź powstaje na podstawie bazy wiedzy i trafia do wersji roboczych. Efektem deklarowanym przez autorkę
            jest krótszy czas obsługi, spójniejsza komunikacja i odciążenie zespołu. Siłą case study jest dojrzała
            granica: nie zaczynać od automatycznej wysyłki.
        </Txt>
        <Sidenote>
            Do pełnej karty wyniku potrzebne byłyby: liczba wiadomości, mediana czasu, acceptance rate, reopen rate,
            błędy krytyczne i udział eskalacji przed oraz po wdrożeniu.
        </Sidenote>

        <h2 className="toc">Case 3. Mniejszy pipeline, lepsza decyzja</h2>
        <Txt className="justify">
            Michał Trubacz proponuje wykorzystać AI do porównywania informacji z rozmowy z jawnymi kryteriami
            kwalifikacji. Sukcesem nie jest więcej leadów, ale wcześniejsze zamknięcie tematów bez potencjału i lepsze
            wykorzystanie czasu zespołu. To odwraca typowy dashboard aktywności: spadek liczby otwartych szans może być
            dobrym wynikiem, jeśli rośnie ich przewidywalność.
        </Txt>
        <Sidenote>
            Metryczka Michała Trubacza nie została dostarczona. Przed finalnym wydaniem należy uzupełnić profil autora.
        </Sidenote>

        <h2 className="toc">Case 4. AI jako audytor rozmów</h2>
        <Txt className="justify">
            Szymon Mierzwa opisuje rejestrowanie rozmów, transkrypcję i ocenę względem firmowego skryptu. Dzięki temu
            manager zespołu 6–7 osób może objąć kontrolą więcej rozmów niż przy ręcznym odsłuchiwaniu. Autor podkreśla
            też koszt uczenia: przez pierwsze dwa miesiące jego automatyzacja kontaktu na Instagramie osiągała wyniki
            gorsze od człowieka; poprawa nastąpiła po około trzech miesiącach optymalizacji.
        </Txt>
        <Sidenote>
            To doświadczenie autora, nie eksperyment. Audyt AI powinien być kalibrowany przez co najmniej dwóch
            oceniających, a wynik nie może samodzielnie przesądzać o ocenie pracownika. W UE analiza emocji w miejscu
            pracy może dodatkowo wejść w zakres praktyk zakazanych AI Act — oceniaj zachowania i treść, nie „emocje”.
        </Sidenote>

        <h2 className="toc">Case 5. Szybka walidacja i system marki</h2>
        <Txt className="justify">
            Tomasz Guzik opisuje budowanie lekkich lejków w 24–48 godzin: research niszy, landing, treści, płatności i
            analityka służą najpierw walidacji. Piotr Cieluchowski dodaje warstwę spójności wizualnej — techniczny opis
            palety, typografii, gridu i tekstur oraz utrzymywanie kontekstu pomiędzy slajdami. Razem tworzą strategię:
            szybko sprawdź tezę, lecz nie myl prototypu z finalnym aktywem.
        </Txt>
        <Sidenote>
            Materiały zawierają deklarowane oszczędności kosztów i wzrosty watch time, leadów lub konwersji, ale nie
            opisują mianowników i metod pomiaru. Z tego powodu nie wykorzystujemy ich jako statystyk rynkowych.
            Metryczka Piotra Cieluchowskiego nie została dostarczona.
        </Sidenote>

        <h2 className="toc">Case 6. Agent bada ścieżkę zakupową rynku</h2>
        <Txt className="justify">
            Anna Prończuk-Omiotek i Patryk Omiotek opisują firmę fintech przygotowującą wejście do Polski. Zamiast
            ręcznie przeglądać pojedyncze sklepy, agent przechodził publicznie dostępne ścieżki checkoutu, identyfikował
            metody płatności i dostawców oraz porządkował informacje o firmach. Autorzy deklarują skrócenie czasu do
            insightu z tygodni do godzin i możliwość zbadania szerszej próby przy niższym koszcie.
        </Txt>
        <Sidenote>
            To opis dostarczony przez autorów bez nazwy klienta, liczebności próby i niezależnego audytu. Najbardziej
            transferowalna jest konstrukcja: jawny schemat obserwacji, dowód z konkretnej strony, data i możliwość
            ponownego uruchomienia. Automatyczne przechodzenie stron musi respektować regulaminy, zabezpieczenia i prawo.
        </Sidenote>

        <h2 className="toc">Case 7. Monitoring rynku zamiast kwartalnego zrzutu</h2>
        <Txt className="justify">
            W drugim case study firma oferująca dynamic pricing użyła AI do ciągłego monitorowania cen, ofert i zmian
            konkurencji. Zespół nie czekał już na okresowy raport: dostawał alert, gdy pojawiała się odchyłka wymagająca
            interpretacji. Autorzy nazywają to przejściem od sprzedaży reaktywnej do adaptacyjnej.
        </Txt>
        <Sidenote>
            Ciągłość nie jest wartością sama w sobie. Bez mierzenia precision alertów system może jedynie przyspieszyć
            chaos. Ustal próg zmiany, źródła, częstotliwość, właściciela decyzji oraz koszt false positive i false negative.
        </Sidenote>

        <h2 className="toc">Case 8. RAG skraca drogę od spotkania do oferty</h2>
        <Txt className="justify">
            W trzecim case study zespół B2B zbudował asystenta korzystającego z zatwierdzonych szablonów, cenników,
            FAQ i przykładów wygranych ofert. Po spotkaniu system przygotowywał follow-up oraz draft propozycji.
            Autorzy deklarują skrócenie czasu pracy z 45 do 10 minut i po trzech miesiącach obsługę o 35% większej
            liczby zapytań bez zwiększania zespołu.
        </Txt>
        <Sidenote>
            Wyniki pochodzą z materiału autorów; brakuje mianowników, rozkładu poprawek i kontroli zmian równoległych.
            Przed skalowaniem zmierz acceptance rate, błędy cenowe, czas zatwierdzenia i to, czy większa przepustowość
            przełożyła się na kwalifikowane szanse. Sama architektura RAG nie gwarantuje poufności danych.
        </Sidenote>

        <h2 className="toc">Case 9. Discovery bez pustego formularza</h2>
        <Txt className="justify">
            Mateusz Wyciślik opisuje flow, w którym transkrypt spotkania zasila raport persony, przykładową listę leadów
            i kwestionariusz wstępnie uzupełniony odpowiedziami klienta. Zespół najpierw ocenia dopasowanie; jeśli jest
            ono wystarczające, klient zwykle po 20–30 minutach dostaje materiał do korekty. Dopiero zatwierdzony kontekst
            staje się podstawą demo. Dzięki temu klient nie przepisuje drugi raz tego, co już powiedział.
        </Txt>
        <Sidenote>
            Czas 20–30 minut jest deklaracją autora dla jego procesu, nie benchmarkiem rynkowym. Pełny test powinien
            porównać zgodność pól z rozmową, liczbę korekt klienta, czas zespołu, odsetek no-fit oraz wpływ na przejście
            do kolejnego etapu.
        </Sidenote>

        <h2 className="toc">Jak napisać własne case study</h2>
        <Table
            columns={[
                {header: 'Pole', accessor: 'field'},
                {header: 'Co wpisać', accessor: 'content'},
            ]}
            data={[
                {field: 'Kontekst', content: 'Segment, rola, kanał, wolumen, długość cyklu i dojrzałość procesu'},
                {field: 'Problem', content: 'Konkretny koszt, czas, błąd lub ograniczenie przed zmianą'},
                {field: 'Interwencja', content: 'Model, dane, workflow, człowiek, czas pilota i zmiany równoległe'},
                {field: 'Baseline', content: 'Ten sam KPI przed zmianą lub porównywalna grupa kontrolna'},
                {field: 'Wynik', content: 'Licznik, mianownik, okres, segmenty i rozkład, nie tylko średnia'},
                {field: 'Koszt', content: 'Technologia, wdrożenie, kontrola, utrzymanie i incydenty'},
                {field: 'Ograniczenia', content: 'Braki danych, bias doboru, sezonowość i inne możliwe przyczyny'},
                {field: 'Decyzja', content: 'Skalować, zmienić, zatrzymać — oraz według jakiego progu'},
            ]}
        />
    </Chapter>
)

export default Content;
