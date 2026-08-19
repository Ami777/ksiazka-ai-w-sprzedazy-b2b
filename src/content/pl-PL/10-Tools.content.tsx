import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {Tips} from "@/book-elements/elements/Tips/Tips.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Narzędzia',
            subtitle: 'Wybieraj narzędzia wokół zadań i danych, nie wokół logo dostawcy.',
        }}
        colorSchema={{accent: '#0f4c5c', textOnAccent: '#ffffff', lightBg: '#dff3f5'}}
    >
        <h2 className="toc">Najpierw funkcja, potem aplikacja</h2>
        <Txt className="justify">
            Lista narzędzi starzeje się szybciej niż dobrze opisany proces. Zamiast rankingu „najlepszych AI”
            potrzebujesz więc mapy funkcji. Jedno narzędzie może należeć do kilku kategorii, a tę samą funkcję mogą
            realizować różne produkty. <HL>Wybierasz całą drogę od danych do decyzji, nie sam model</HL>.
        </Txt>
        <Table
            columns={[
                {header: 'Warstwa', accessor: 'layer'},
                {header: 'Zadanie', accessor: 'job'},
                {header: 'Przykładowe kategorie', accessor: 'examples'},
                {header: 'Pytanie kontrolne', accessor: 'gate'},
            ]}
            data={[
                {layer: 'Dane', job: 'Pozyskanie i uzupełnienie informacji', examples: 'CRM, bazy firm i kontaktów, formularze', gate: 'Czy mamy prawo i cel, aby te dane przetwarzać?'},
                {layer: 'Pamięć', job: 'Udostępnienie wiedzy firmowej', examples: 'Baza wiedzy, wyszukiwanie semantyczne, dokumenty', gate: 'Czy źródła mają właściciela, wersję i datę?'},
                {layer: 'Analiza', job: 'Analiza, łączenie informacji i tworzenie treści', examples: 'Model językowy, asystent analizujący tekst i obraz, klasyfikator', gate: 'Czy zadanie ma sprawdzalną definicję jakości?'},
                {layer: 'Sterowanie procesem', job: 'Przekazywanie danych i uruchamianie kroków', examples: 'Make, Zapier, n8n, procesy CRM', gate: 'Co się stanie po błędzie lub duplikacie?'},
                {layer: 'Kanał', job: 'Kontakt i praca handlowca', examples: 'E-mail, telefon, LinkedIn, wideokonferencja', gate: 'Czy mamy zgodę, właściwy kanał i przejrzyste zasady kontaktu?'},
                {layer: 'Pomiar', job: 'Ocena jakości i wyniku', examples: 'CRM, raporty zarządcze, próby porównawcze, audyt rozmów', gate: 'Czy widzimy liczbę wszystkich przypadków, koszt i punkt odniesienia?'},
            ]}
        />
        <h2 className="toc">Siedem rodzin narzędzi</h2>
        <Txt className="justify">
            Każda z poniższych grup może przyspieszyć pracę, ale żadna nie poprawi sama danych wejściowych. Jeżeli w
            CRM są stare kontakty, proces sprzedaży opisuje nieaktualny sposób działania, a wiedza o ofercie leży w
            kilku sprzecznych plikach, AI szybciej przetworzy właśnie ten bałagan. Może też nadać błędnej odpowiedzi
            przekonujący ton. Przed zakupem narzędzia ustal więc, skąd bierze ono informacje, kto je aktualizuje i jak
            pracownik rozpozna niepewny wynik.
        </Txt>
        <NumberedList items={[
            {title: 'Asystenci ogólnego przeznaczenia', description: <>ChatGPT, Claude, Gemini czy Microsoft Copilot pomagają analizować tekst, obrazy, arkusze i rozmowy. To dobre miejsce do ręcznego sprawdzenia pomysłu przed budową automatyzacji. Wynik zależy od przekazanych materiałów. Jeżeli pracownik wklei stary cennik, asystent nie wie, że istnieje nowszy. Wersja prywatna i firmowa mogą też inaczej przechowywać dane, dlatego sprawdzaj konkretny plan.</>},
            {title: 'Wyszukiwanie i analiza źródeł', description: <>Tryby takie jak Deep Research oraz Perplexity skracają zbieranie materiału z wielu stron. Ich odpowiedź jest listą tropów, a nie gotowym dowodem. Program może połączyć aktualny raport ze starą stroną albo źle odczytać tabelę. Otwórz najważniejsze źródła, sprawdź datę i upewnij się, że naprawdę potwierdzają wniosek.</>},
            {title: 'Bazy firm i uzupełnianie danych', description: <>Sales Navigator, Apollo, Clay i podobne usługi zbierają sygnały o firmach oraz osobach. Pomagają uzupełnić brakujące stanowisko czy wielkość firmy, lecz dane mogą być stare, sklejone z kilku osób albo zebrane w celu, który nie pasuje do Twojego użycia. Ustal pochodzenie, datę i legalny cel każdego ważnego pola.</>, pb: true},
            {title: 'CRM z funkcjami AI', description: <>Salesforce, HubSpot, Dynamics i systemy branżowe podsumowują historię, sugerują następne działanie i uzupełniają rekordy. Znają kontekst procesu, bo pracują blisko danych sprzedażowych. To również ryzyko. Błędny numer, nieaktualny etap albo pomylona osoba mogą zostać automatycznie zapisane jako oficjalna wersja informacji i potem wpłynąć na raporty oraz kolejne działania.</>},
            {title: 'Analiza rozmów', description: <>Gong, Clari, Fathom, Fireflies i funkcje spotkań zamieniają rozmowę w zapis, notatkę i wskazówki dla menedżera. Słabe nagranie, branżowe nazwy i kilku mówiących naraz obniżają jakość zapisu. Przed nagrywaniem ustal sposób poinformowania uczestników, podstawę prawną, czas przechowywania oraz osoby z dostępem.</>},
            {title: 'Automatyzacja i agenci AI', description: <>Make, Zapier, n8n oraz funkcje wbudowane w inne programy przekazują dane między skrzynką, systemem CRM i modelem AI. Najpierw uruchom prostą, stałą kolejność kroków. Dopiero później pozwól AI wybierać dalsze działanie i tylko tam, gdzie człowiek może zobaczyć podstawę decyzji, zatrzymać proces oraz naprawić błąd.</>, pb: true},
            {title: 'Tworzenie materiałów', description: <>Canva, Gamma, generatory obrazu i aplikacje z AI pomagają tworzyć prezentacje, grafiki i demonstracje. Bez aktualnych danych mogą jednak powtórzyć starą cenę, nieistniejącą funkcję albo niespójną obietnicę. Zasady marki powinny obejmować paletę, typografię, sposób użycia obrazów, zatwierdzone przykłady i listę zakazanych sformułowań, a nie tylko jedno długie polecenie.</>},
        ]}/>
        <h2 className="toc">Dwanaście zastosowań z warsztatu handlowca</h2>
        <Txt className="justify">
            Ten sam zestaw narzędzi przydaje się w różnych momentach pracy handlowca. Poniższa mapa nie jest rankingiem
            produktów. Wybierz z niej jeden problem i przeprowadź mały test. Aplikację oraz integrację dobierz dopiero
            wtedy, gdy test potwierdzi wartość.
        </Txt>
        <Table
            columns={[
                {header: 'Zastosowanie', accessor: 'use'},
                {header: 'Przykłady narzędzi', accessor: 'tools'},
                {header: 'Bramka jakości', accessor: 'gate'},
            ]}
            data={[
                {use: '1. Pogłębiona analiza rynku i konta', tools: 'ChatGPT, Gemini, Perplexity', gate: 'Otwórz źródła; oddziel fakty od wniosków.'},
                {use: '2. Uzupełnianie danych firm i kontaktów', tools: 'Wyszukiwarki, strony firm, bazy firm i kontaktów', gate: 'Sprawdź pochodzenie, aktualność i legalny cel.'},
                {use: '3. Transkrypcja i analiza rozmowy', tools: 'Fireflies, Fathom, funkcje spotkań', gate: 'Poinformuj uczestników; oceń jakość transkryptu.'},
                {use: '4. Spersonalizowana oferta', tools: 'Asystent z szablonami, cenami i transkryptem', gate: 'Zatwierdź liczby, zakres i zobowiązania.'},
                {use: '5. Podsumowanie historii w CRM', tools: 'HubSpot i inne systemy CRM z AI', gate: 'Pokaż źródło zalecenia i nie nadpisuj bez kontroli.'},
                {use: '6. Analiza długiego wątku e-mail', tools: 'Gmail z Gemini i podobni asystenci', gate: 'Potwierdź dokumenty, terminy i odbiorców.'},
                {use: '7. Wsparcie menedżera sprzedaży', tools: 'Agent AI z kryteriami i zapisami rozmów', gate: 'Porównaj ocenę z oceną menedżera; oceniaj zachowania, nie emocje.'},
                {use: '8. Dyktowanie zamiast pisania', tools: 'Wispr Flow, Superwhisper', gate: 'Przejrzyj nazwy, liczby i dane poufne przed wysłaniem.'},
                {use: '9. Prezentacje', tools: 'Gamma i narzędzia prezentacyjne z AI', gate: 'Sprawdź fakty, markę, układ i prawa do materiałów.'},
                {use: '10. Redystrybucja treści', tools: 'Opus Clip i edytory z AI', gate: 'Każdy format musi zachować sens oryginału.'},
                {use: '11. Infografiki', tools: 'Gemini i modele analizujące tekst oraz obraz', gate: 'Zweryfikuj tekst, liczby, logo oraz czytelność.'},
                {use: '12. Proces od kontaktu do oczekiwanego wyniku', tools: 'Platforma z agentami AI, np. GigaSell.AI', gate: 'Zdefiniuj cel, uprawnienia, kanały, dziennik zdarzeń i przekazanie sprawy człowiekowi.'},
            ]}
        />
        <Sidenote>
            Narzędzia natywne w CRM-ie lub poczcie mają wygodny dostęp do historii, lecz ten sam dostęp zwiększa ryzyko.
            Uprawnienia powinny odpowiadać konkretnemu zadaniu, a nie całemu kontu użytkownika „na wszelki wypadek”.
        </Sidenote>
        <PB/>
        <h2 className="toc">Model, aplikacja i proces to nie to samo</h2>
        <Txt className="justify">
            Model generuje lub klasyfikuje. Aplikacja dodaje interfejs, uprawnienia i integracje. Proces określa
            kolejność działań, wyjątki oraz odpowiedzialność. Świetny model w źle zaprojektowanym procesie może
            produkować błędy szybciej. Przeciętny model często daje stabilniejszy wynik, jeśli dostanie dobrą wiedzę,
            jasny format i przykłady.
        </Txt>
        <Sidenote>
            Nie wybieraj modelu na podstawie jednego efektownego polecenia. Zbuduj zestaw 20–50 reprezentatywnych
            przypadków: łatwych, granicznych, z brakującymi danymi i celowo mylących. Porównaj jakość, koszt, czas,
            stabilność oraz zachowanie po odmowie.
        </Sidenote>
        <h2 className="toc">Karta wyboru narzędzia</h2>
        <Table
            columns={[
                {header: 'Kryterium', accessor: 'criterion'},
                {header: 'Co sprawdzić', accessor: 'check'},
                {header: 'Dowód', accessor: 'evidence'},
            ]}
            data={[
                {criterion: 'Dopasowanie do zadania', check: 'Jakość na własnym zestawie testowym', evidence: 'Zaślepiona ocena wyników'},
                {criterion: 'Dane i prywatność', check: 'Czas przechowywania, uczenie modelu, miejsce danych, umowa powierzenia i podwykonawcy', evidence: 'Umowa i dokumentacja planu'},
                {criterion: 'Kontrola', check: 'Role, logi, wersjonowanie, możliwość zatrzymania', evidence: 'Test incydentu i eksport logów'},
                {criterion: 'Integracja', check: 'CRM, skrzynka, kalendarz, możliwość połączenia systemów i limity', evidence: 'Próba na kopii procesu'},
                {criterion: 'Ekonomia', check: 'Koszt subskrypcji, użycia, wdrożenia, kontroli i błędów', evidence: 'Pełny koszt dla 3 i 12 miesięcy'},
                {criterion: 'Wyjście', check: 'Eksport danych, usunięcie, przeniesienie poleceń i wiedzy', evidence: 'Próba odejścia od dostawcy'},
            ]}
        />
        <AiPrompt
            qr={{id: 'tools-compare'}}
            title="Polecenie do porównania narzędzi"
            prompt={`Jesteś analitykiem operacji sprzedażowych. Porównaj poniższe narzędzia wyłącznie dla zadania: [ZADANIE].

Kontekst procesu: [UŻYTKOWNICY, WOLUMEN, CRM, KANAŁY].
Dane: [RODZAJE DANYCH, W TYM DANE OSOBOWE].
Warunki konieczne: [MIEJSCE PRZECHOWYWANIA DANYCH, UMOWA POWIERZENIA, LOGOWANIE FIRMOWE, DZIENNIK ZDARZEŃ, MOŻLIWOŚĆ INTEGRACJI, BUDŻET].

1. Najpierw wypisz informacje, których brakuje.
2. Oddziel fakty z dokumentacji od wniosków.
3. Dla każdej opcji oceń jakość, kontrolę, prywatność, integrację, pełny koszt i ryzyko wyjścia w skali 1–5.
4. Przy każdym fakcie podaj źródło i datę weryfikacji.
5. Zaproponuj małą próbę oraz warunki jej rozwinięcia lub zatrzymania.
6. Jeżeli nie możesz potwierdzić cechy, wpisz „niezweryfikowane”.`}
        />
        <h2 className="toc">Baza wiedzy: przewaga, która nie mieści się w modelu</h2>
        <Txt className="justify">
            Wyobraź sobie wspólną skrzynkę, na którą codziennie trafiają te same pytania klientów. Skrzynkę,
            automatyzację i model można połączyć szybko. Bez dobrej wiedzy firmowej taki układ będzie jednak szybciej
            produkował niepewne odpowiedzi. Potrzebuje bazy częstych pytań, zatwierdzonych odpowiedzi oraz zasad
            eskalacji. Dopiero z nimi ogólny model staje się użytecznym asystentem zespołu.
        </Txt>
        <Txt className="justify">
            W rozbudowanym wariancie asystent przeszukuje zatwierdzone szablony, cenniki, FAQ i wygrane oferty,
            a po spotkaniu przygotowuje wiadomość podsumowującą oraz szkic propozycji. Tak działa podejście nazywane
            RAG, od angielskiego „retrieval-augmented generation”. Po polsku można je opisać jako tworzenie odpowiedzi
            na podstawie odnalezionych materiałów. Model otrzymuje potrzebne fragmenty firmowej wiedzy w chwili
            tworzenia odpowiedzi. Sam skrót „RAG” nie gwarantuje jednak
            bezpieczeństwa. O tym decydują architektura, umowy, kontrola dostępu, czas przechowywania i możliwość sprawdzenia,
            z których dokumentów powstała odpowiedź.
        </Txt>
        <PB/>
        <Tips title="Minimalny pakiet wiedzy" tips={[
            'Oferta, zakres i wyłączenia opisane językiem klienta.',
            'Przykłady poprawnych i błędnych odpowiedzi wraz z wyjaśnieniem.',
            'Reguły cenowe, rabatowe i warunki wymagające zgody przełożonego.',
            'Słownik pojęć branżowych oraz zakazane obietnice.',
            'Właściciel każdego dokumentu, data aktualizacji i termin przeglądu.',
            'Procedura „nie wiem”: pytanie uzupełniające, eskalacja albo bezpieczna odmowa.',
        ]}/>
        <h2 className="toc">Minimalna liczba narzędzi wygrywa z kolekcją subskrypcji</h2>
        <Txt className="justify">
            Zacznij od asystenta, systemu referencyjnego i jednego miejsca, które uruchamia kolejne kroki. Dodaj
            narzędzie dopiero wtedy, gdy usuwa konkretne ograniczenie i ma właściciela. Każda nowa integracja zwiększa
            ryzyko wycieku, liczbę punktów awarii i koszt diagnozy. <HL>Jeśli zespół nie potrafi narysować przepływu danych na jednej
            stronie, nie powinien zwiększać autonomii systemu</HL>.
        </Txt>
    </Chapter>
)

export default Content;
