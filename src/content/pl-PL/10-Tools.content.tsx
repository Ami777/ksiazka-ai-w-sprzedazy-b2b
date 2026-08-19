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
            subtitle: 'Buduj stack wokół zadań i danych, nie wokół logo dostawcy.',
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
                {layer: 'Dane', job: 'Pozyskanie i wzbogacenie informacji', examples: 'CRM, Sales Intelligence, enrichment, formularze', gate: 'Czy mamy prawo i cel, aby te dane przetwarzać?'},
                {layer: 'Pamięć', job: 'Udostępnienie wiedzy firmowej', examples: 'Baza wiedzy, wyszukiwanie semantyczne, dokumenty', gate: 'Czy źródła mają właściciela, wersję i datę?'},
                {layer: 'Rozumowanie', job: 'Analiza, synteza i generowanie', examples: 'LLM, multimodalny asystent, klasyfikator', gate: 'Czy zadanie ma testowalną definicję jakości?'},
                {layer: 'Sterowanie procesem', job: 'Przekazywanie danych i uruchamianie kroków', examples: 'Make, Zapier, n8n, procesy CRM', gate: 'Co się stanie po błędzie lub duplikacie?'},
                {layer: 'Kanał', job: 'Kontakt i praca handlowca', examples: 'E-mail, telefon, LinkedIn, wideokonferencja', gate: 'Czy mamy zgodę, właściwy kanał i transparentność?'},
                {layer: 'Pomiar', job: 'Ocena jakości i wyniku', examples: 'CRM, BI, eksperymenty, audyt rozmów', gate: 'Czy widzimy mianownik, koszt i punkt odniesienia?'},
            ]}
        />
        <h2 className="toc">Siedem rodzin narzędzi</h2>
        <NumberedList items={[
            {title: 'Asystenci ogólnego przeznaczenia', description: <>ChatGPT, Claude, Gemini czy Microsoft Copilot pomagają analizować tekst, obrazy, arkusze i rozmowy. Są dobrym laboratorium promptów. Wersja konsumencka i firmowa mogą mieć inne zasady retencji, treningu oraz administracji — sprawdzaj konkretny plan, nie tylko markę.</>},
            {title: 'Research z wyszukiwaniem i cytowaniami', description: <>Deep Research, Perplexity i podobne tryby skracają zebranie materiału. Ich odpowiedź jest mapą tropów, nie dowodem. Otwórz źródło, sprawdź datę, próbę i to, czy cytat wspiera zdanie.</>},
            {title: 'Sales intelligence i enrichment', description: <>Sales Navigator, Apollo, Clay i inne usługi porządkują sygnały o kontach i osobach. Największym ryzykiem jest traktowanie „dostępne publicznie” jako synonimu „wolno dowolnie użyć”. Ustal pochodzenie, aktualność i dopuszczalny cel danych.</>},
            {title: 'CRM z funkcjami AI', description: <>Salesforce, HubSpot, Dynamics i systemy branżowe potrafią podsumowywać, sugerować kolejne działania i uzupełniać rekordy. Przewagą jest kontekst procesu; wadą może być automatyczne utrwalenie błędu w systemie referencyjnym.</>},
            {title: 'Conversation intelligence', description: <>Gong, Clari, Fathom, Fireflies i funkcje spotkań zamieniają rozmowę w transkrypt, notatkę i sygnały jakości. Przed nagrywaniem ustal informowanie uczestników, podstawę prawną, retencję i dostęp.</>},
            {title: 'Automatyzacja i agenci', description: <>Make, Zapier, n8n oraz automatyzacje natywne łączą skrzynkę, CRM i modele. Zaczynaj od procesu deterministycznego, a decyzje probabilistyczne dodawaj tam, gdzie istnieje bramka i ślad audytowy.</>},
            {title: 'Tworzenie materiałów', description: <>Canva, Gamma, generatory obrazu i aplikacje budowane z AI pomagają tworzyć prezentacje, karuzele i demo. System marki powinien przechowywać paletę, typografię, zasady obrazów i zatwierdzone wzorce, nie tylko jeden „magiczny prompt”.</>},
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
                {use: '1. Deep research rynku i konta', tools: 'ChatGPT, Gemini, Perplexity', gate: 'Otwórz źródła; oddziel fakty od syntezy.'},
                {use: '2. Enrichment kont i kontaktów', tools: 'Wyszukiwarki, strony firm, Sales Intelligence', gate: 'Sprawdź pochodzenie, aktualność i legalny cel.'},
                {use: '3. Transkrypcja i analiza rozmowy', tools: 'Fireflies, Fathom, funkcje spotkań', gate: 'Poinformuj uczestników; oceń jakość transkryptu.'},
                {use: '4. Spersonalizowana oferta', tools: 'Asystent z szablonami, cenami i transkryptem', gate: 'Zatwierdź liczby, zakres i zobowiązania.'},
                {use: '5. Podsumowanie historii w CRM', tools: 'HubSpot i inne CRM z AI', gate: 'Pokaż źródło rekomendacji i nie nadpisuj bez kontroli.'},
                {use: '6. Analiza długiego wątku e-mail', tools: 'Gmail z Gemini i podobne copilots', gate: 'Potwierdź dokumenty, terminy i odbiorców.'},
                {use: '7. Coach sprzedażowy', tools: 'Agent z rubryką i transkryptami', gate: 'Kalibruj z managerem; oceniaj zachowania, nie emocje.'},
                {use: '8. Dyktowanie zamiast pisania', tools: 'Wispr Flow, Superwhisper', gate: 'Przejrzyj nazwy, liczby i dane poufne przed wysłaniem.'},
                {use: '9. Prezentacje', tools: 'Gamma i narzędzia prezentacyjne z AI', gate: 'Sprawdź fakty, markę, układ i prawa do materiałów.'},
                {use: '10. Redystrybucja treści', tools: 'Opus Clip i edytory z AI', gate: 'Każdy format musi zachować sens oryginału.'},
                {use: '11. Infografiki', tools: 'Gemini i modele multimodalne', gate: 'Zweryfikuj tekst, liczby, logo oraz czytelność.'},
                {use: '12. Proces od kontaktu do konwersji', tools: 'Platforma agentowa, np. GigaSell.AI', gate: 'Zdefiniuj cel, uprawnienia, kanały, logi i hand-off.'},
            ]}
        />
        <Sidenote>
            Narzędzia natywne w CRM lub poczcie mają wygodny dostęp do historii, lecz ten sam dostęp zwiększa ryzyko.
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
            Nie wybieraj modelu na podstawie jednego efektownego promptu. Zbuduj zestaw 20–50 reprezentatywnych
            przypadków: łatwych, granicznych, brakujących danych i celowo mylących. Porównaj jakość, koszt, czas,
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
                {criterion: 'Dane i prywatność', check: 'Retencja, trening, region, DPA, podwykonawcy', evidence: 'Umowa i dokumentacja planu'},
                {criterion: 'Kontrola', check: 'Role, logi, wersjonowanie, możliwość zatrzymania', evidence: 'Test incydentu i eksport logów'},
                {criterion: 'Integracja', check: 'CRM, skrzynka, kalendarz, API, limity', evidence: 'Pilot na kopii procesu'},
                {criterion: 'Ekonomia', check: 'Koszt licencji, tokenów, wdrożenia, kontroli i błędów', evidence: 'TCO dla 3 i 12 miesięcy'},
                {criterion: 'Wyjście', check: 'Eksport danych, usunięcie, przeniesienie promptów i wiedzy', evidence: 'Próba offboardingu'},
            ]}
        />
        <AiPrompt
            qr={{id: 'tools-compare'}}
            title="Prompt do porównania narzędzi"
            prompt={`Jesteś analitykiem Revenue Operations. Porównaj poniższe narzędzia wyłącznie dla zadania: [ZADANIE].

Kontekst procesu: [UŻYTKOWNICY, WOLUMEN, CRM, KANAŁY].
Dane: [RODZAJE DANYCH, W TYM DANE OSOBOWE].
Warunki konieczne: [REGION, DPA, SSO, LOGI, API, BUDŻET].

1. Najpierw wypisz informacje, których brakuje.
2. Oddziel fakty z dokumentacji od wniosków.
3. Dla każdej opcji oceń jakość, kontrolę, prywatność, integrację, TCO i ryzyko wyjścia w skali 1–5.
4. Przy każdym fakcie podaj źródło i datę weryfikacji.
5. Zaproponuj test pilotażowy i kryteria stop/go.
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
            a po spotkaniu przygotowuje follow-up oraz szkic propozycji. Tak działa podejście RAG: model otrzymuje
            potrzebne fragmenty firmowej wiedzy w chwili tworzenia odpowiedzi. Sam skrót „RAG” nie gwarantuje jednak
            bezpieczeństwa. O tym decydują architektura, umowy, kontrola dostępu, retencja i możliwość sprawdzenia,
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
        <h2 className="toc">Minimalny stack wygrywa z kolekcją subskrypcji</h2>
        <Txt className="justify">
            Zacznij od asystenta, systemu referencyjnego i jednego miejsca, które uruchamia kolejne kroki. Dodaj
            narzędzie dopiero wtedy, gdy usuwa konkretne ograniczenie i ma właściciela. Każda nowa integracja zwiększa
            ryzyko wycieku, liczbę punktów awarii i koszt diagnozy. <HL>Jeśli zespół nie potrafi narysować przepływu danych na jednej
            stronie, nie powinien zwiększać autonomii systemu</HL>.
        </Txt>
    </Chapter>
)

export default Content;
