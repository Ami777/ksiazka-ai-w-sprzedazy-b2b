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
            title: 'Szybkie wskazówki',
            subtitle: 'Małe zmiany, które możesz przetestować przed końcem tygodnia.',
        }}
        colorSchema={{accent: '#7a5c16', textOnAccent: '#ffffff', lightBg: '#fbf1cd'}}
    >
        <h2 className="toc">Research i przygotowanie</h2>
        <Tips title="Lepszy kontekst" tips={[
            'Poproś AI, aby przed odpowiedzią zadało pytania i wskazało brakujące dane.',
            'Wymagaj trzech sekcji: fakty, wnioski i pytania do weryfikacji.',
            'Do każdego faktu zapisuj link, datę publikacji i datę odczytu.',
            'Dodaj sekcję „czego nie wiemy” do każdej karty konta.',
            'Wyznacz czas na research; jego głębokość dopasuj do wartości i prawdopodobieństwa szansy.',
            'Zbuduj listę sygnałów zmiany charakterystycznych dla Twojego ICP.',
        ]}/>
        <h2 className="toc">Prompty i wiedza</h2>
        <Tips title="Stabilniejszy wynik" tips={[
            'Pokaż dwa dobre i jeden zły przykład wraz z wyjaśnieniem różnicy.',
            'Wymuś format danych, ale pozostaw wartość null zamiast zachęcać do zgadywania.',
            'Oddziel stałe zasady firmy od instrukcji konkretnego zadania.',
            'Wersjonuj prompt razem z bazą wiedzy i datą testu.',
            'Dodaj jawne kryteria odmowy oraz procedurę eskalacji.',
            'Testuj prompt na przypadkach granicznych, nie tylko na najlepszym przykładzie.',
        ]}/>
        <AiPrompt
            qr={{id: 'tips-self-checking-prompt'}}
            title="Prompt, który sam sprawdza swoje braki"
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
            'Follow-up zawsze pokazuj jako szkic do zatwierdzenia, dopóki acceptance rate nie jest stabilny.',
            'Mierz wykonanie next steps, nie tylko szybkość wysłania podsumowania.',
        ]}/>
        <PB/>
        <h2 className="toc">Outbound</h2>
        <Tips title="Trafność zamiast ozdobników" tips={[
            'Najpierw testuj listę i trigger, potem temat, a dopiero później stylistykę wiadomości.',
            'Jedna wiadomość = jeden sygnał, jedna hipoteza i jedno pytanie.',
            'Nie personalizuj informacjami, których użycie byłoby dla odbiorcy niepokojące.',
            'Klasyfikuj odpowiedzi co najmniej jako pozytywne, neutralne, negatywne, automatyczne i skargi.',
            'Wyłącz automat po skardze, błędnej tożsamości lub przekroczeniu dopuszczalnego odsetka niedostarczonych wiadomości.',
            'Nie pozwalaj AI wymyślać referencji, klientów, integracji ani wyników.',
        ]}/>
        <h2 className="toc">Skróty warsztatowe Mateusza</h2>
        <Tips title="Odzyskaj czas bez budowania wielkiego systemu" tips={[
            'Dyktuj pierwszą wersję notatki lub maila w Wispr Flow albo Superwhisper, a potem sprawdź nazwy, liczby i adresatów.',
            'Zapytaj copilota w poczcie o listę dokumentów, terminów i zobowiązań z długiego wątku; każde wskaż w oryginalnej wiadomości.',
            'Przed spotkaniem poproś CRM o oś czasu konta oraz sprzeczne lub nieaktualne informacje, zamiast kolejnego ogólnego streszczenia.',
            'Po rozmowie zmierz udział mówienia, ale traktuj go jako sygnał do odsłuchu, nie automatyczną ocenę jakości.',
            'Z transkryptu przygotuj wariant prezentacji w Gamma, lecz zachowaj firmowy szablon i ręcznie zweryfikuj każdy slajd.',
            'Jedno nagranie rozdziel na klipy, artykuł i newsletter dopiero po wskazaniu tezy, której nie wolno zniekształcić.',
            'Infografikę generuj z dostarczonego źródła, nie z pamięci modelu; osobno sprawdź tekst, skalę i podpis.',
        ]}/>
        <h2 className="toc">Wdrożenie</h2>
        <Tips title="Od copilota do automatu" tips={[
            'Tydzień 1: człowiek ręcznie używa AI i opisuje poprawki.',
            'Tydzień 2: system automatycznie pobiera wejście, ale nie wykonuje akcji.',
            'Tydzień 3: niskiego ryzyka wyniki trafiają do kolejki zatwierdzenia.',
            'Tydzień 4: automatyzuj tylko klasy, które przekroczyły próg jakości i mają bezpieczną ścieżkę zastępczą.',
            'Przeglądaj losową próbkę także wtedy, gdy dashboard jest zielony.',
            'Zachowuj możliwość szybkiego powrotu do ostatniej dobrej wersji.',
        ]}/>
        <PB/>
        <h2 className="toc">Pięć pytań przed kliknięciem „automatyzuj”</h2>
        <Table
            columns={[
                {header: 'Pytanie', accessor: 'question'},
                {header: 'Jeśli odpowiedź brzmi „nie”', accessor: 'action'},
            ]}
            data={[
                {question: 'Czy wynik da się obiektywnie ocenić?', action: 'Zbuduj rubrykę i przykłady.'},
                {question: 'Czy błąd jest wykrywalny przed skutkiem?', action: 'Zostaw zatwierdzenie człowieka.'},
                {question: 'Czy akcja jest odwracalna?', action: 'Dodaj kolejkę, opóźnienie lub tryb szkicu.'},
                {question: 'Czy mamy prawo użyć danych i kanału?', action: 'Zatrzymaj proces i przeprowadź analizę prawną.'},
                {question: 'Czy znamy baseline i guardrail?', action: 'Najpierw zmierz proces manualny.'},
            ]}
        />
        <Txt className="justify">
            Najbardziej użyteczna wskazówka jest mało efektowna: <HL>gdy AI daje słaby wynik, nie zmieniaj od razu
            modelu</HL>. Sprawdź wejście, definicję zadania, kryteria, przykłady i źródła. Dopiero potem porównuj modele.
        </Txt>
    </Chapter>
)

export default Content;
