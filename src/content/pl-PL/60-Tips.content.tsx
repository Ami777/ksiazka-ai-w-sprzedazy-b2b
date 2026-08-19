import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {Tips} from "@/book-elements/elements/Tips/Tips.tsx";
import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Praktyczne wskazówki',
            subtitle: 'Małe zmiany, które możesz przetestować przed końcem tygodnia.',
        }}
        colorSchema={{accent: '#7a5c16', textOnAccent: '#ffffff', lightBg: '#fbf1cd'}}
    >
        <h2 className="toc">Analiza i przygotowanie</h2>
        <Tips title="Lepszy kontekst" tips={[
            'Poproś AI, aby przed odpowiedzią zadało pytania i wskazało brakujące dane.',
            'Wymagaj trzech sekcji: fakty, wnioski i pytania do weryfikacji.',
            'Do każdego faktu zapisuj link, datę publikacji i datę odczytu.',
            'Dodaj sekcję „czego nie wiemy” do każdej karty konta.',
            'Wyznacz czas na analizę; jej głębokość dopasuj do wartości i prawdopodobieństwa szansy.',
            'Zbuduj listę sygnałów zmiany charakterystycznych dla Twojego profilu idealnego klienta.',
        ]}/>
        <AiPrompt
            qr={{id: 'tips-research'}}
            title="Przygotowanie karty firmy przed kontaktem"
            prompt={`Przygotuj kartę firmy [FIRMA] przed rozmową o [OFERTA].

Najpierw zadaj mi do 7 pytań o profil idealnego klienta, wartość potencjalnej szansy i cel rozmowy. Następnie:
1. wypisz maksymalnie 5 faktów ze źródłem, datą publikacji i datą odczytu,
2. oddziel fakty od wniosków,
3. wskaż sygnały zmiany pasujące do naszego profilu klienta,
4. zaproponuj pytania, które pozwolą sprawdzić przypuszczenia,
5. dodaj sekcję „czego nie wiemy”.

Nie poświęcaj więcej niż [LIMIT CZASU] na analizę. Jeżeli nie znajdziesz wiarygodnego sygnału, napisz to wprost.`}
        />
        <div className="break-inside-avoid-page">
            <h2 className="toc break-before-page">Polecenia i wiedza</h2>
            <Tips title="Stabilniejszy wynik" tips={[
            'Pokaż dwa dobre i jeden zły przykład wraz z wyjaśnieniem różnicy.',
            'Wymuś format danych, ale przy brakującej informacji pozostaw napis „brak danych” zamiast zachęcać do zgadywania.',
            'Oddziel stałe zasady firmy od instrukcji konkretnego zadania.',
            'Oznaczaj wersję polecenia razem z bazą wiedzy i datą próby.',
            'Dodaj jawne kryteria odmowy oraz procedurę eskalacji.',
            'Sprawdzaj polecenie na przypadkach granicznych, nie tylko na najlepszym przykładzie.',
            ]}/>
        </div>
        <AiPrompt
            qr={{id: 'tips-self-checking-prompt'}}
            title="Polecenie, które sprawdza własne braki"
            prompt={`Wykonaj zadanie: [ZADANIE].

Kontekst: [KONTEKST].
Dozwolone źródła: [ŹRÓDŁA].
Kryteria jakości: [KRYTERIA].

Przed wynikiem:
1. wskaż brakujące informacje,
2. oznacz założenia,
3. sprawdź sprzeczności,
4. zdecyduj, czy powinieneś wykonać zadanie, zadać pytanie czy odmówić.

Po wyniku dodaj krótką listę faktów wymagających weryfikacji przez człowieka.`}
        />
        <h2 className="toc">Rozmowy i CRM</h2>
        <Tips title="Mniej administracji, więcej pamięci" tips={[
            'Po rozmowie generuj najpierw różnice względem CRM, a nie pełny rekord do nadpisania.',
            'Przy kluczowych polach wymagaj cytatu i znacznika czasu.',
            'Terminy zapisuj w formacie ISO ze strefą czasową, a nie „w przyszły wtorek”.',
            'Oddziel to, co klient powiedział, od interpretacji handlowca i rekomendacji AI.',
            'Wiadomość po spotkaniu zawsze pokazuj jako szkic do zatwierdzenia, dopóki odsetek zatwierdzanych wersji nie jest stabilny.',
            'Mierz wykonanie następnych kroków, nie tylko szybkość wysłania podsumowania.',
        ]}/>
        <AiPrompt
            qr={{id: 'tips-call-crm'}}
            title="Rozmowa, zmiany w CRM i wiadomość do klienta"
            prompt={`Porównaj zapis rozmowy z aktualnym rekordem CRM.

Przygotuj trzy części:
1. ZMIANY W CRM: tylko pola, które trzeba dodać lub zmienić. Przy każdym podaj cytat i znacznik czasu.
2. USTALENIA: oddziel słowa klienta, interpretację handlowca i zalecenie AI.
3. WIADOMOŚĆ PO SPOTKANIU: szkic z decyzjami, osobami odpowiedzialnymi i datami zapisanymi jako RRRR-MM-DD.

Nie nadpisuj rekordu. Pokaż starą i proponowaną wartość obok siebie. Przy braku danych wpisz „brak danych”. Na końcu wypisz następne kroki i sposób sprawdzenia, czy zostały wykonane.`}
        />
        <PB/>
        <h2 className="toc">Pierwszy kontakt z potencjalnym klientem</h2>
        <Tips title="Trafność zamiast ozdobników" tips={[
            'Najpierw sprawdzaj listę i sygnał zmiany, potem temat, a dopiero później stylistykę wiadomości.',
            'Jedna wiadomość = jeden sygnał, jedna hipoteza i jedno pytanie.',
            'Nie personalizuj informacjami, których użycie byłoby dla odbiorcy niepokojące.',
            'Klasyfikuj odpowiedzi co najmniej jako pozytywne, neutralne, negatywne, automatyczne i skargi.',
            'Wyłącz automat po skardze, błędnej tożsamości lub przekroczeniu dopuszczalnego odsetka niedostarczonych wiadomości.',
            'Nie pozwalaj AI wymyślać referencji, klientów, integracji ani wyników.',
        ]}/>
        <AiPrompt
            qr={{id: 'tips-first-contact'}}
            title="Pierwsza wiadomość oparta na sygnale"
            prompt={`Przygotuj pierwszą wiadomość do [ROLA] w firmie [FIRMA] na podstawie zatwierdzonego sygnału [SYGNAŁ].

Zanim napiszesz:
1. sprawdź, czy odbiorca i firma pasują do profilu idealnego klienta,
2. pokaż źródło i datę sygnału,
3. oddziel fakt od przypuszczenia,
4. zatrzymaj się, jeśli tożsamość odbiorcy jest niepewna albo brakuje podstawy kontaktu.

Wiadomość ma zawierać jeden sygnał, jedno ostrożne przypuszczenie i jedno pytanie. Nie używaj informacji prywatnych, zmyślonych klientów, wyników ani funkcji produktu. Przygotuj również kategorie odpowiedzi: pozytywna, neutralna, negatywna, automatyczna i skarga.`}
        />
        <h2 className="toc">Przygotowanie do spotkania z notatek i rozmów</h2>
        <Tips title="Odzyskaj czas bez budowania wielkiego systemu" tips={[
            'Dyktuj pierwszą wersję notatki lub maila w Wispr Flow albo Superwhisper, a potem sprawdź nazwy, liczby i adresatów.',
            'Poproś asystenta w poczcie o listę dokumentów, terminów i zobowiązań z długiego wątku; każde wskaż w oryginalnej wiadomości.',
            'Przed spotkaniem poproś CRM o oś czasu konta oraz sprzeczne lub nieaktualne informacje, zamiast kolejnego ogólnego streszczenia.',
            'Po rozmowie zmierz udział mówienia, ale traktuj go jako sygnał do odsłuchu, nie automatyczną ocenę jakości.',
            'Z transkryptu przygotuj wariant prezentacji w Gamma, lecz zachowaj firmowy szablon i ręcznie zweryfikuj każdy slajd.',
            'Jedno nagranie rozdziel na klipy, artykuł i newsletter dopiero po wskazaniu tezy, której nie wolno zniekształcić.',
            'Infografikę generuj z dostarczonego źródła, nie z pamięci modelu; osobno sprawdź tekst, skalę i podpis.',
        ]}/>
        <AiPrompt
            qr={{id: 'tips-meeting-prep'}}
            title="Przygotowanie do spotkania na podstawie historii kontaktu"
            prompt={`Przygotuj mnie do spotkania z [FIRMA] na podstawie historii CRM, wątku e-mail i notatek z rozmów.

Zwróć:
1. oś czasu kontaktu z datami i źródłem każdej informacji,
2. listę dokumentów, terminów i zobowiązań wraz z osobami odpowiedzialnymi,
3. sprzeczne albo nieaktualne informacje,
4. pytania, które pozostają bez odpowiedzi,
5. krótką propozycję planu spotkania,
6. materiały, które warto przygotować.

Nie twórz ogólnego streszczenia. Przy każdej ważnej informacji wskaż oryginalną wiadomość, notatkę lub fragment rozmowy. Jeżeli dane są niepełne, napisz „brak danych”.`}
        />
        <h2 className="toc">Wdrożenie</h2>
        <Tips title="Od copilota do automatu" tips={[
            'Tydzień 1: człowiek ręcznie używa AI i opisuje poprawki.',
            'Tydzień 2: system automatycznie pobiera wejście, ale nie wykonuje akcji.',
            'Tydzień 3: wyniki niskiego ryzyka trafiają do kolejki do zatwierdzenia.',
            'Tydzień 4: automatyzuj tylko grupy przypadków, które przekroczyły próg jakości i mają bezpieczną ścieżkę zastępczą.',
            'Przeglądaj losową próbkę także wtedy, gdy raport nie pokazuje problemów.',
            'Zachowuj możliwość szybkiego powrotu do ostatniej dobrej wersji.',
        ]}/>
        <AiPrompt
            qr={{id: 'tips-implementation'}}
            title="Czterotygodniowy plan bezpiecznego uruchomienia"
            prompt={`Ułóż czterotygodniowy plan uruchomienia AI dla procesu [PROCES].

Kontekst: [ZESPÓŁ, LICZBA SPRAW, SYSTEMY, DANE, RYZYKO].

Plan ma zawierać:
1. tydzień ręcznej pracy z AI i sposób zapisywania poprawek,
2. tydzień automatycznego pobierania danych bez wykonywania działań,
3. tydzień kolejki zatwierdzeń dla przypadków niskiego ryzyka,
4. warunki automatyzacji tylko sprawdzonych grup przypadków,
5. losową próbkę do stałej kontroli,
6. bezpieczną ścieżkę ręczną, wyłącznik awaryjny i powrót do ostatniej dobrej wersji.

Przy każdym tygodniu podaj właściciela, miernik jakości, warunek przejścia dalej i warunek zatrzymania. Nie zakładaj, że proces jest gotowy do automatyzacji.`}
        />
        <PB/>
        <h2 className="toc">Pięć pytań przed kliknięciem „automatyzuj”</h2>
        <Table
            columns={[
                {header: 'Pytanie', accessor: 'question'},
                {header: 'Jeśli odpowiedź brzmi „nie”', accessor: 'action'},
            ]}
            data={[
                {question: 'Czy wynik da się obiektywnie ocenić?', action: 'Zbuduj rubrykę i przykłady.'},
                {question: 'Czy błąd jest wykrywalny przed skutkiem?', action: 'Zostaw zatwierdzenie przez człowieka.'},
                {question: 'Czy akcja jest odwracalna?', action: 'Dodaj kolejkę, opóźnienie lub tryb szkicu.'},
                {question: 'Czy mamy prawo użyć danych i kanału?', action: 'Zatrzymaj proces i przeprowadź analizę prawną.'},
                {question: 'Czy znamy wynik dotychczasowej pracy i granicę bezpieczeństwa?', action: 'Najpierw zmierz proces wykonywany ręcznie.'},
            ]}
        />
        <Txt className="justify">
            Najbardziej użyteczna wskazówka jest mało efektowna: <HL>gdy AI daje słaby wynik, nie zmieniaj od razu
            modelu</HL>. Sprawdź wejście, definicję zadania, kryteria, przykłady i źródła. Dopiero potem porównuj modele.
        </Txt>
    </Chapter>
)

export default Content;
