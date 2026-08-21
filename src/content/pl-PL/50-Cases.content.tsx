import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {EvidenceLadder, FlowDiagram, ImplementationPath, SalesTimeSplit} from "./parts/BookVisuals.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Liczby i wdrożenia',
            subtitle: 'Dziewięć procesów, ich wyniki i lekcje, które możesz przenieść do swojego zespołu.',
        }}
        colorSchema={{accent: '#344b7a', textOnAccent: '#ffffff', lightBg: '#e7ecf7'}}
    >
        <h2 className="toc">Gdzie znika czas handlowca</h2>
        <Txt className="justify">
            Popularność narzędzi mówi niewiele o pracy zespołu. W raporcie Salesforce handlowcy deklarowali, że
            faktyczna sprzedaż zajmuje 28% ich tygodnia. Pozostałe 72% nie tworzy automatycznie puli czasu do odzyskania.
            Najpierw trzeba rozłożyć ten czas na konkretne zadania i sprawdzić, gdzie AI skraca pracę bez pogorszenia
            jakości danych, decyzji i kontaktu z klientem.
        </Txt>
        <SalesTimeSplit/>
        <Table
            columns={[
                {header: 'Liczba', accessor: 'number'},
                {header: 'Co opisuje', accessor: 'meaning'},
                {header: 'Czego nie dowodzi', accessor: 'limit'},
            ]}
            data={[
                {number: '21%', meaning: 'Liderzy sprzedaży deklarujący pełne wdrożenie generatywnej AI w kupowaniu i sprzedaży B2B, McKinsey 2024', limit: 'Że wdrożenie było skuteczne lub pełne według jednej definicji'},
                {number: '22%', meaning: 'Liderzy deklarujący próby wybranych zastosowań, McKinsey 2024', limit: 'Że próby zaczęły działać w codziennej pracy'},
                {number: '28%', meaning: 'Deklarowany wzrost odsetka odpowiedzi przy personalizacji, LinkedIn i Ipsos 2025', limit: 'Że personalizacja spowodowała zmianę i że wynik powtórzy się w Twojej grupie'},
                {number: '1 tydzień', meaning: 'Deklarowane średnie skrócenie cyklu przy automatyzacji CRM, LinkedIn i Ipsos 2025', limit: 'Identycznego efektu dla każdego cyklu i CRM'},
                {number: '85%', meaning: 'Użytkownicy agentów AI mówiący, że odzyskują czas na ważniejszą pracę, Salesforce 2026', limit: 'Rzeczywistej liczby odzyskanych godzin i wpływu na przychód'},
                {number: '8×', meaning: 'Wyższa konwersja przy reakcji na zapytanie przychodzące w pierwszych 5 minutach, InsideSales 2021', limit: 'Efektu w zimnym kontakcie; raport dostawcy nie opisuje każdej branży'},
                {number: '1 na 4', meaning: 'Stanowiska, których zadania mogą zmienić się pod wpływem generatywnej AI, ILO–NASK 2025', limit: 'Że jedno na cztery stanowiska zniknie; raport wskazuje raczej zmianę zadań'},
            ]}
        />
        <EvidenceLadder/>

        <h2 className="toc">Jak czytać opisy wdrożeń</h2>
        <Txt className="justify">
            Poniższe wdrożenia pokazują, jak zespoły użyły AI do konkretnego zadania. Nie są rankingiem narzędzi ani
            obietnicą, że inna firma osiągnie taki sam wynik. Przy każdym przykładzie zwróć uwagę na pracę przed zmianą,
            zadanie przejęte przez system, punkt kontroli człowieka i sposób pomiaru. Te cztery elementy są ważniejsze
            niż nazwa aplikacji.
        </Txt>
        <Txt className="justify">
            Zastanów się też, czy Twój proces ma podobne dane, skalę i ograniczenia. Skrócenie przygotowania oferty w
            zespole z uporządkowanym cennikiem nie mówi nic o firmie, w której handlowcy używają kilku sprzecznych
            arkuszy. Liczba z jednego wdrożenia jest punktem do postawienia własnego celu, a nie gotowym celem dla
            wszystkich.
        </Txt>
        <Txt className="justify">
            Czytając przykład, zacznij od pytania „czy mamy ten sam problem?”. Jeżeli tak, odtwórz małą wersję procesu
            na własnych danych i porównaj ją z dotychczasową pracą. Jeżeli nie, potraktuj opis jako inspirację do
            rozłożenia własnego problemu na kroki.
        </Txt>
        <ImplementationPath/>

        <h2 className="toc break-before-page">Wdrożenie 1. Od piętnastu minut analizy do gotowego pomysłu na rozmowę</h2>
        <Txt className="justify">
            W procesie wdrożonym przez Jarosława Kałasza handlowiec otwierał stronę firmy, LinkedIn, rejestry i kilka
            zakładek z wiadomościami. Po kilkunastu minutach składał z nich pierwszą wiadomość. Proces dawał przyzwoity efekt, ale nie dało się
            go powtarzać dla większej liczby kont bez obniżenia jakości. Automatyzacja przejęła zbieranie danych,
            porządkowanie sygnałów i przygotowanie szkicu. Handlowiec nadal wybierał konto, oceniał hipotezę i
            zatwierdzał tekst. W tym układzie czas przygotowania pojedynczego kontaktu spadł z około 15 do 2–3 minut,
            a możliwy wolumen wzrósł trzykrotnie do pięciokrotnie.
        </Txt>
        <FlowDiagram
            steps={[
                {actor: 'Człowiek', title: 'Wybiera konto', description: 'Wskazuje firmę i sygnał wart sprawdzenia.'},
                {actor: 'Automat', title: 'Zbiera źródła', description: 'Łączy publiczne dane z kilku miejsc.'},
                {actor: 'AI', title: 'Układa hipotezę', description: 'Oddziela fakty od założeń i tworzy szkic.'},
                {actor: 'Człowiek', title: 'Sprawdza i wysyła', description: 'Ocenia trafność, poprawia tekst i podejmuje decyzję.'},
                {actor: 'System', title: 'Zapisuje wynik', description: 'Łączy odpowiedź z użytymi sygnałami.'},
            ]}
            caption="Przyspiesza zbieranie i porządkowanie informacji; wybór konta oraz wysyłka pozostają po stronie handlowca."
        />
        <Sidenote>
            Nie kopiuj mnożnika wolumenu jako celu. Zacznij od 20 wiadomości przygotowanych ręcznie, nazwij cechy
            dobrej analizy, a potem porównaj procesy na podobnych firmach. Mierz pozytywne odpowiedzi, zakwalifikowane
            rozmowy, czas kontroli i błędy źródłowe. Więcej wysyłek bez lepszych rozmów nie jest sukcesem.
        </Sidenote>

        <h2 className="toc break-before-page">Wdrożenie 2. Skrzynka jako kolejka kontrolowanych szkiców</h2>
        <Txt className="justify">
            Katarzyna Gorzędowska zaczęła od powtarzalnych pytań klientów i najemców. Zamiast od razu budować
            chatbota wysyłającego odpowiedzi, zespół potraktował skrzynkę jak kolejkę kontrolowanych szkiców. Wiadomość
            najpierw otrzymuje kategorię i poziom ryzyka, potem system pobiera właściwy fragment bazy wiedzy i tworzy
            odpowiedź w wersjach roboczych. Pracownik widzi źródło, poprawia treść albo eskaluje sprawę. Dopiero historia
            zaakceptowanych przypadków pokazuje, które klasy można bezpiecznie automatyzować dalej.
        </Txt>
        <FlowDiagram
            steps={[
                {actor: 'Klient', title: 'Przesyła wiadomość', description: 'Pytanie trafia do wspólnej skrzynki.'},
                {actor: 'AI', title: 'Rozpoznaje sprawę', description: 'Nadaje kategorię i poziom ryzyka.'},
                {actor: 'System', title: 'Pobiera wiedzę', description: 'Wybiera zatwierdzony fragment i jego wersję.'},
                {actor: 'AI', title: 'Tworzy szkic', description: 'Pisze odpowiedź i pokazuje źródło.'},
                {actor: 'Człowiek', title: 'Zatwierdza lub eskaluje', description: 'Poprawia, wysyła albo przekazuje sprawę dalej.'},
            ]}
            caption="Skrzynka staje się kolejką szkiców z widocznym źródłem i bramką człowieka."
        />
        <Sidenote>
            W raporcie tego procesu umieść typowy czas obsługi, odsetek zatwierdzonych szkiców, ponownie otwarte sprawy, błędy
            krytyczne i udział eskalacji. Jeżeli czas spada, ale rośnie liczba ponownie otwieranych spraw, system tylko
            przeniósł koszt na późniejszy etap.
        </Sidenote>

        <h2 className="toc break-before-page">Wdrożenie 3. Mniej otwartych szans, lepsza decyzja</h2>
        <Txt className="justify">
            Michał Trubacz opisuje zespół z wieloma otwartymi szansami, któremu ich lista nie pomaga przewidywać wyniku.
            Kolejna ocena w skali 0–100 nie rozwiąże tego problemu. AI porównywała transkrypt i dane CRM z jawnymi kryteriami: problemem, wpływem, priorytetem,
            procesem decyzji, gotowością wdrożeniową i dopasowaniem. Przy każdym kryterium pokazywała dowód albo pytanie,
            którego handlowiec jeszcze nie zadał. Dzięki temu menedżer mógł szybciej zamknąć temat bez potencjału lub
            skierować następną rozmowę na konkretną lukę.
        </Txt>
        <FlowDiagram
            steps={[
                {actor: 'System', title: 'Łączy rozmowę z CRM', description: 'Zestawia transkrypt z danymi szansy.'},
                {actor: 'AI', title: 'Sprawdza kryteria', description: 'Do każdego kryterium szuka dowodu.'},
                {actor: 'AI', title: 'Pokazuje luki', description: 'Wskazuje brak danych albo następne pytanie.'},
                {actor: 'Człowiek', title: 'Podejmuje decyzję', description: 'Kończy temat albo planuje kolejną rozmowę.'},
            ]}
            caption="Ocena prowadzi do dowodu lub pytania, a nie do samotnej liczby w CRM."
        />
        <Sidenote>
            W tym procesie spadek liczby otwartych szans może być dobrym wynikiem. Sprawdzaj, czy rośnie trafność forecastu,
            odsetek wygranych wśród zakwalifikowanej grupy i czas przeznaczony na najlepsze szanse. Nie pozwól, aby punktacja ukryła
            brak danych albo stała się automatycznym wyrokiem.
        </Sidenote>

        <h2 className="toc break-before-page">Wdrożenie 4. AI jako pomoc w przeglądzie rozmów</h2>
        <Txt className="justify">
            W zespole Szymona Mierzwy menedżer sześciu–siedmiu osób nie mógł ręcznie odsłuchać reprezentatywnej części
            rozmów. Transkrypcja i agent wyposażony w firmowy skrypt pozwoliły oceniać większą próbę według tej samej
            listy kryteriów: kontrakt rozmowy, diagnozę, słuchanie, proces decyzji i następne kroki. Wynik nie trafiał prosto do
            arkusza ocen. Najpierw prowadził menedżera do konkretnych fragmentów rozmowy, a dopiero potem stawał się
            podstawą rozmowy rozwojowej. Ten sam zespół sprawdzał również automatyzację kontaktu na Instagramie; przez pierwsze
            dwa miesiące działała gorzej od człowieka, a poprawa pojawiła się dopiero po około trzech miesiącach iteracji.
        </Txt>
        <FlowDiagram
            steps={[
                {actor: 'System', title: 'Wybiera próbę', description: 'Dobiera rozmowy do regularnego przeglądu.'},
                {actor: 'AI', title: 'Tworzy transkrypt', description: 'Zapisuje rozmowę i oznacza jej fragmenty.'},
                {actor: 'AI', title: 'Porównuje z rubryką', description: 'Wskazuje zachowania i brakujące elementy.'},
                {actor: 'Człowiek', title: 'Wraca do nagrania', description: 'Sprawdza wskazane miejsca i kalibruje ocenę.'},
                {actor: 'Człowiek', title: 'Prowadzi coaching', description: 'Ustala jedno zachowanie do przećwiczenia.'},
            ]}
            caption="AI zawęża materiał do odsłuchu; ocena i rozmowa rozwojowa należą do menedżera."
        />
        <Sidenote>
            Skalowanie kontroli nie zwalnia z kalibracji. Porównaj AI z co najmniej dwoma oceniającymi i regularnie
            wracaj do rozbieżnych przypadków. Wynik nie powinien samodzielnie przesądzać o ocenie pracownika. W UE analiza
            emocji w miejscu pracy może wejść w zakres praktyk zakazanych AI Act — oceniaj zachowania i treść rozmowy,
            nie rzekomy stres, szczerość czy entuzjazm.
        </Sidenote>

        <h2 className="toc break-before-page">Wdrożenie 5. Szybkie sprawdzenie pomysłu i system marki</h2>
        <Txt className="justify">
            Tomasz Guzik pokazuje, jak w ciągu 24–48 godzin zamienić nową hipotezę oferty w prosty lejek: zbadać niszę, przygotować
            prostą stronę, treści, płatność i podstawową analitykę. Szybkość ma jednak służyć sprawdzeniu pomysłu, a nie tworzeniu
            iluzji gotowego biznesu. Piotr Cieluchowski dodaje do tego opis stylu: paletę, typografię, siatkę,
            tekstury, reguły zdjęć i kilka wzorcowych ekranów. Model generuje warianty w tym kontekście, a człowiek
            pilnuje hierarchii informacji, praw do materiałów i prawdziwości obietnic.
        </Txt>
        <FlowDiagram
            steps={[
                {actor: 'Człowiek', title: 'Stawia hipotezę', description: 'Określa odbiorcę, obietnicę i oczekiwany krok.'},
                {actor: 'Człowiek', title: 'Ustala reguły marki', description: 'Daje modelowi paletę, siatkę, przykłady i zakazy.'},
                {actor: 'AI', title: 'Tworzy warianty', description: 'Przygotowuje stronę i materiały do próby.'},
                {actor: 'Człowiek', title: 'Sprawdza i publikuje', description: 'Kontroluje treść, prawa i zgodność wizualną.'},
                {actor: 'System', title: 'Mierzy próbę', description: 'Pokazuje, czy warto rozwijać pomysł.'},
            ]}
            caption="Szybki prototyp sprawdza jedną hipotezę, zanim powstanie docelowy lejek i pełny system marki."
        />
        <Sidenote>
            Przed publikacją próby ustal jedno oczekiwane działanie i koszt wariantu. Wyniki takie jak czas oglądania, liczba kontaktów
            czy współczynnik konwersji mają sens dopiero z mianownikiem, okresem i porównywalnym ruchem. Prototyp ma
            odpowiedzieć „czy warto inwestować dalej?”, a nie udawać finalny system marki.
        </Sidenote>

        <h2 className="toc break-before-page">Wdrożenie 6. Agent AI bada ścieżkę zakupową rynku</h2>
        <Txt className="justify">
            Anna Prończuk-Omiotek i Patryk Omiotek pracowali z firmą fintech przygotowującą wejście do Polski. Firma
            musiała ustalić, z jakich metod i dostawców płatności korzystają konkretne sklepy internetowe. Wcześniej pracownik ręcznie przechodził proces zakupu, szukał danych
            firmy w regulaminach i rejestrach, a następnie uzupełniał arkusz. Agent wykonywał tę samą, jasno opisaną
            sekwencję: otwierał publicznie dostępną ścieżkę zakupową, identyfikował metodę płatności, zapisywał dowód i
            łączył go z informacją o podmiocie. Czas od rozpoczęcia analizy do gotowego obrazu rynku skrócił się z tygodni
            do godzin, a zespół mógł sprawdzić znacznie większą część rynku.
        </Txt>
        <FlowDiagram
            steps={[
                {actor: 'Człowiek', title: 'Ustala próbę', description: 'Wybiera sklepy, pola i zasady obserwacji.'},
                {actor: 'Automat', title: 'Przechodzi ścieżkę', description: 'Otwiera publiczny proces zakupowy.'},
                {actor: 'AI', title: 'Rozpoznaje płatność', description: 'Zapisuje metodę, dostawcę, źródło i datę.'},
                {actor: 'Człowiek', title: 'Sprawdza próbkę', description: 'Weryfikuje rekordy i niejednoznaczne przypadki.'},
                {actor: 'System', title: 'Buduje obraz rynku', description: 'Porządkuje potwierdzone wyniki do analizy.'},
            ]}
            caption="Każdy rekord zachowuje ślad źródła, datę i status weryfikacji."
        />
        <Sidenote>
            Najważniejszy jest tu nie agent, lecz powtarzalny schemat obserwacji. Każdy rekord powinien zawierać adres,
            datę, fragment dowodu i status weryfikacji. Wynik „nie udało się ustalić” jest lepszy od zgadywania.
            Automatyczne przechodzenie stron musi respektować regulaminy, zabezpieczenia, obciążenie serwisu i prawo.
        </Sidenote>

        <h2 className="toc break-before-page">Wdrożenie 7. Alarm cenowy zamiast kwartalnego raportu</h2>
        <Txt className="justify">
            Firma działająca w środowisku dynamicznych cen podejmowała decyzje o rabatach i pozycji oferty na podstawie
            okresowych analiz oraz informacji przynoszonych przez handlowców. Rynek zmieniał się jednak szybciej niż
            cykl raportowy, więc reakcja następowała dopiero po pogorszeniu wyników. Agent zaczął regularnie zbierać
            ceny, zakres ofert i ruchy konkurentów, porównywać je z własną ofertą oraz wskazywać odchylenia wymagające uwagi.
            Zamiast kolejnego zrzutu danych zespół otrzymywał kartę alarmu: co się zmieniło, względem czego, z jakiego
            źródła i jaka decyzja może być potrzebna. Sprzedaż zaczęła reagować na sygnały poprzedzające wynik, nie
            dopiero na sam spadek wyniku.
        </Txt>
        <FlowDiagram
            steps={[
                {actor: 'Człowiek', title: 'Ustala monitoring', description: 'Wskazuje źródła, rytm i próg zmiany.'},
                {actor: 'Automat', title: 'Zbiera ceny', description: 'Odczytuje oferty własne i konkurencyjne.'},
                {actor: 'System', title: 'Porównuje odchylenia', description: 'Oddziela zwykły ruch od ważnej zmiany.'},
                {actor: 'AI', title: 'Tworzy kartę alarmu', description: 'Opisuje zmianę, punkt odniesienia i źródło.'},
                {actor: 'Człowiek', title: 'Decyduje', description: 'Analizuje sygnał i wybiera reakcję.'},
            ]}
            caption="Monitoring ma prowadzić do decyzji, a nie do kolejnego raportu, którego nikt nie czyta."
        />
        <Sidenote>
            Ciągłość monitoringu nie jest wartością sama w sobie. Ustal próg zmiany, częstotliwość, właściciela decyzji
            oraz koszt fałszywego alarmu i przeoczenia. Mierz odsetek alarmów, które rzeczywiście doprowadziły do analizy
            lub decyzji. Jeśli zespół zaczyna je ignorować, system produkuje szum, nie przewagę.
        </Sidenote>

        <h2 className="toc break-before-page">Wdrożenie 8. Asystent korzystający z firmowej wiedzy skraca drogę do oferty</h2>
        <Txt className="justify">
            W kilkunastoosobowym dziale handlowym przygotowanie podsumowania i oferty po spotkaniu zajmowało około 45
            minut. Ogólny chatbot nie pomagał wystarczająco: za każdym razem trzeba było wklejać cenniki, specyfikacje i
            warunki. Zespół zbudował więc asystenta korzystającego z zatwierdzonych szablonów, aktualnych cenników, FAQ,
            specyfikacji produktów i przykładów wygranych ofert. Po spotkaniu handlowiec dodawał kluczowe ustalenia, a
            system tworzył e-mail oraz szkic oferty. Kontrola całości zajmowała około 10 minut. Po trzech miesiącach ten
            sam zespół obsługiwał o 35% więcej zapytań ofertowych.
        </Txt>
        <FlowDiagram
            steps={[
                {actor: 'Człowiek', title: 'Utrzymuje wiedzę', description: 'Aktualizuje cenniki, wzory i zatwierdzone przykłady.'},
                {actor: 'Człowiek', title: 'Dodaje ustalenia', description: 'Przekazuje notatkę ze spotkania.'},
                {actor: 'System', title: 'Pobiera fragmenty', description: 'Wybiera właściwe dokumenty i wersje.'},
                {actor: 'AI', title: 'Tworzy materiały', description: 'Przygotowuje e-mail i szkic oferty.'},
                {actor: 'Człowiek', title: 'Sprawdza całość', description: 'Kontroluje ceny, zobowiązania i wysyłkę.'},
            ]}
            caption="Asystent korzysta z zatwierdzonej wiedzy, lecz nie przejmuje odpowiedzialności za ofertę."
        />
        <Sidenote>
            Przed rozszerzeniem procesu zmierz odsetek zatwierdzonych szkiców, rodzaj poprawek, błędy cenowe, czas zatwierdzenia i odsetek
            obsłużonych zapytań. Wzrost przepustowości nie wystarczy, jeśli szkice tworzą zobowiązania bez pokrycia.
            Sposób tworzenia odpowiedzi na podstawie odnalezionych materiałów sam nie gwarantuje poufności. Liczą się
            dostawcy, miejsce przetwarzania, umowy, uprawnienia i czas przechowywania.
        </Sidenote>

        <h2 className="toc break-before-page">Wdrożenie 9. Rozpoznanie potrzeb bez pustego formularza</h2>
        <Txt className="justify">
            W procesie Mateusza Wyciślika po krótkiej rozmowie discovery transkrypt trafia do systemu. System porządkuje informacje o ofercie, grupie
            docelowej, problemie i oczekiwanym wyniku. Zespół najpierw decyduje, czy rozwiązanie pasuje. Jeśli potrafi
            dostarczyć wartość, przygotowuje raport o odbiorcy, próbkę potencjalnych firm i kwestionariusz wypełniony tym,
            co klient już powiedział. Klient dostaje materiał zwykle po 20–30 minutach: nie zaczyna od pustej strony,
            tylko poprawia, dopowiada i zatwierdza kontekst. Dopiero na tej podstawie powstaje pokaz z prawdziwymi
            przykładami potencjalnych odbiorców i wiadomości. Na etapie demonstracji nic nie jest wysyłane.
        </Txt>
        <FlowDiagram
            steps={[
                {actor: 'Klient', title: 'Rozmawia z zespołem', description: 'Opisuje ofertę, odbiorcę, problem i cel.'},
                {actor: 'AI', title: 'Porządkuje fakty', description: 'Wydobywa ustalenia z transkryptu.'},
                {actor: 'Człowiek', title: 'Sprawdza dopasowanie', description: 'Decyduje, czy firma może dostarczyć wartość.'},
                {actor: 'System', title: 'Tworzy pakiet', description: 'Przygotowuje raport, próbkę i wstępny kwestionariusz.'},
                {actor: 'Klient', title: 'Potwierdza kontekst', description: 'Poprawia materiał przed pokazem rozwiązania.'},
            ]}
            caption="Klient nie wypełnia pustego formularza; potwierdza materiał przygotowany z rozmowy."
        />
        <Sidenote>
            Dla własnego procesu zmierz zgodność pól z rozmową, liczbę korekt klienta, czas zespołu, udział decyzji
            o braku dopasowania i przejście do kolejnego etapu. Czas 20–30 minut jest punktem odniesienia z jednego wdrożenia, nie
            obietnicą dla każdej firmy. Klient nie musi ponownie wykonywać pracy, którą zrobił już podczas rozmowy.
        </Sidenote>
    </Chapter>
)

export default Content;
