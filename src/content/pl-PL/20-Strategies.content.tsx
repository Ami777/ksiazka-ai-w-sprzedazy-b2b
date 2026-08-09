import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {WorkflowLoop} from "./parts/BookVisuals.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Strategie',
            subtitle: 'AI ma zwiększać trafność decyzji i liczbę wartościowych rozmów — nie tylko aktywność.',
        }}
        colorSchema={{accent: '#6b2d5c', textOnAccent: '#ffffff', lightBg: '#f7e4f0'}}
    >
        <h2 className="toc">Strategia zaczyna się od ograniczenia</h2>
        <Txt className="justify">
            Każdy zespół ma wąskie gardło. Czasem jest nim brak leadów, częściej jakość listy, zbyt późna kwalifikacja,
            słaby dostęp do komitetu zakupowego, wolny follow-up albo brak wiedzy o tym, dlaczego transakcje stoją.
            Automatyzacja etapu, który nie jest ograniczeniem, tworzy lokalną sprawność bez wyniku. <HL>Najpierw nazwij
            decyzję, którą chcesz podejmować szybciej lub lepiej</HL>.
        </Txt>
        <Table
            columns={[
                {header: 'Objaw', accessor: 'symptom'},
                {header: 'Możliwe ograniczenie', accessor: 'constraint'},
                {header: 'Pierwszy test AI', accessor: 'test'},
            ]}
            data={[
                {symptom: 'Duży pipeline, niski win rate', constraint: 'Za późne odrzucanie słabych szans', test: 'Analiza kryteriów kwalifikacji i luk w discovery'},
                {symptom: 'Mało odpowiedzi', constraint: 'Lista lub hipoteza problemu, nie copy', test: 'Porównanie segmentów i triggerów przed generowaniem wiadomości'},
                {symptom: 'Długi cykl', constraint: 'Brak interesariuszy albo niejasny proces decyzji', test: 'Mapa komitetu zakupowego i next-best question'},
                {symptom: 'CRM jest pusty', constraint: 'Praca administracyjna po rozmowie', test: 'Transkrypcja → pola CRM → zatwierdzenie'},
                {symptom: 'Nierówna jakość zespołu', constraint: 'Brak wspólnego standardu', test: 'Audyt rozmów względem jednej rubryki'},
                {symptom: 'Wiele pilotaży bez ROI', constraint: 'Brak właściciela i kryteriów stop/go', test: 'Jednostronicowa karta eksperymentu'},
            ]}
        />
        <h2 className="toc">Od ICP do hipotezy wartości</h2>
        <Txt className="justify">
            Ideal Customer Profile nie powinien być listą branż i wielkości firmy. Użyteczny ICP łączy sytuację,
            problem, koszt bezczynności, zdolność do zmiany i sposób zakupu. AI może przeglądać sygnały i przygotować
            hipotezę, ale handlowiec musi odróżnić fakt od interpretacji.
        </Txt>
        <NumberedList items={[
            {title: 'Sytuacja', description: <>Co wydarzyło się w firmie: nowy rynek, rekrutacja, zmiana systemu, presja kosztowa, regulacja?</>},
            {title: 'Problem', description: <>Jaki mierzalny proces nie działa i kto odczuwa skutek?</>},
            {title: 'Znaczenie', description: <>Ile kosztuje opóźnienie, ryzyko lub utracona możliwość?</>},
            {title: 'Gotowość', description: <>Czy istnieje właściciel, budżet, dane i zdolność wdrożeniowa?</>},
            {title: 'Dopasowanie', description: <>Czy nasza przewaga ma znaczenie właśnie w tej sytuacji?</>},
        ]}/>
        <AiPrompt
            title="Research konta bez udawania pewności"
            prompt={`Przygotuj hipotezę rozmowy z firmą [FIRMA] dla rozwiązania [ROZWIĄZANIE].

Zasady:
- użyj wyłącznie źródeł opublikowanych w ostatnich 18 miesiącach, chyba że starsze jest nadal obowiązującym dokumentem;
- oddziel FAKTY, WNIOSKI i PYTANIA;
- przy każdym fakcie podaj link i datę;
- nie zgaduj przychodów, technologii, problemów ani danych osobowych;
- wskaż 3 sygnały zmiany, 3 możliwe konsekwencje i 5 pytań do weryfikacji;
- zakończ sekcją „czego nie wiemy”.`}
        />
        <h2 className="toc">Kwalifikacja jako system decyzji</h2>
        <Txt className="justify">
            Michał Trubacz zwraca uwagę, że pipeline często staje się rejestrem aktywności. Gdy każdy lead otrzymuje
            podobną uwagę, zespół optymalizuje liczbę ruchów, a nie wartość czasu. AI jest wtedy użyteczne nie jako
            autor kolejnego podsumowania, lecz jako <HL>warstwa standaryzująca ocenę według jawnych kryteriów</HL>.
        </Txt>
        <Table
            columns={[
                {header: 'Kryterium', accessor: 'criterion'},
                {header: 'Dowód w rozmowie', accessor: 'evidence'},
                {header: 'Sygnał ostrzegawczy', accessor: 'warning'},
            ]}
            data={[
                {criterion: 'Problem', evidence: 'Konkretny proces, częstotliwość i właściciel', warning: 'Ogólne zainteresowanie AI'},
                {criterion: 'Wpływ', evidence: 'Koszt, ryzyko lub utracona korzyść', warning: 'Brak konsekwencji bezczynności'},
                {criterion: 'Priorytet', evidence: 'Konkurencja o czas i budżet jest nazwana', warning: '„Wróćmy za kwartał” bez zdarzenia'},
                {criterion: 'Decyzja', evidence: 'Role, kroki, kryteria i termin', warning: 'Jeden kontakt mówi za całą firmę'},
                {criterion: 'Wdrożenie', evidence: 'Dane, integracje i zasoby po zakupie', warning: 'Sukces ma wydarzyć się „sam”'},
                {criterion: 'Dopasowanie', evidence: 'Rozwiązujemy kluczowe ograniczenie', warning: 'Wiele customizacji przed dowodem wartości'},
            ]}
        />
        <Sidenote>
            Wynik scoringu nie powinien ukrywać braku danych. Zamiast „lead 72/100” pokaż ocenę każdego kryterium,
            cytat lub źródło, poziom pewności oraz pytanie, które może zmienić decyzję.
        </Sidenote>
        <h2 className="toc">Personalizacja to trafność, nie liczba zmiennych</h2>
        <Txt className="justify">
            Wstawienie nazwy uczelni, ostatniego posta i informacji o hobby może zwiększyć „osobistość” tekstu, a
            jednocześnie obniżyć jego wiarygodność. Dobra personalizacja łączy obserwowalny sygnał biznesowy z
            uzasadnioną hipotezą i prostym pytaniem. Nie udaje znajomości, której nie ma.
        </Txt>
        <Table
            columns={[
                {header: 'Poziom', accessor: 'level'},
                {header: 'Przykład', accessor: 'example'},
                {header: 'Ocena', accessor: 'assessment'},
            ]}
            data={[
                {level: 'Kosmetyczny', example: '„Widziałem Twój post…” bez związku z ofertą', assessment: 'Łatwy do skalowania, słaba wartość'},
                {level: 'Sygnałowy', example: 'Nowy rynek → hipoteza o lokalizacji procesu sprzedaży', assessment: 'Dobry początek rozmowy'},
                {level: 'Procesowy', example: 'Zmiana CRM → pytanie o jakość migracji i adopcję', assessment: 'Wymaga wiedzy domenowej'},
                {level: 'Ekonomiczny', example: 'Hipoteza wpływu na koszt, czas lub ryzyko', assessment: 'Najwyższa wartość, wymaga ostrożności'},
            ]}
        />
        <h2 className="toc">Multi-threading zamiast wiary w jednego sponsora</h2>
        <Txt className="justify">
            Zakup B2B jest decyzją grupową. LinkedIn w materiale z 2024 r. wskazywał średnio ponad 11 osób w procesie,
            podczas gdy sprzedawca był połączony zwykle z jedną lub dwiema. Liczba jest zależna od segmentu, ale sens
            pozostaje praktyczny: AI może pomóc zmapować role, interesy i brakujące rozmowy. Nie powinno jednak
            automatycznie kontaktować wszystkich osób tą samą historią.
        </Txt>
        <h2 className="toc">Tempo eksperymentów bez chaosu</h2>
        <Txt className="justify">
            Tomasz Guzik opisuje zmianę, w której pomysł może rano stać się prototypem, a wieczorem trafić do rynku.
            Ta zwinność jest przewagą, jeśli zespół potrafi odróżnić prototyp od procesu produkcyjnego. Najpierw
            walidujesz potrzebę i komunikat, potem wzmacniasz design, integracje i skalę. Piotr Cieluchowski pokazuje
            analogiczną logikę w materiałach wizualnych: wyodrębnij „DNA stylu”, zapisz paletę, typografię, układ i
            zasady, a następnie generuj serię w kontrolowanym kontekście.
        </Txt>
        <WorkflowLoop/>
        <h2 className="toc">Strategia autonomii</h2>
        <Txt className="justify">
            Zaczynaj od trybu draftu. Następnie pozwól AI proponować klasyfikacje i pola CRM. Automatyczne wykonanie
            włącz dopiero tam, gdzie błędy są tanie, wykrywalne i odwracalne. Wysoką autonomię rezerwuj dla procesu z
            monitoringiem, limitami, wersjonowaniem i procedurą zatrzymania. <HL>„Human in the loop” ma sens tylko wtedy,
            gdy człowiek ma czas, kompetencję i informację potrzebną do realnego zakwestionowania wyniku</HL>.
        </Txt>
    </Chapter>
)

export default Content;
