import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {ExperimentCycle} from "./parts/BookVisuals.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Strategie',
            subtitle: 'AI ma zwiększać trafność decyzji i liczbę wartościowych rozmów, a nie tylko aktywność.',
        }}
        colorSchema={{accent: '#6b2d5c', textOnAccent: '#ffffff', lightBg: '#f7e4f0'}}
    >
        <h2 className="toc">Strategia zaczyna się od ograniczenia</h2>
        <Txt className="justify">
            Każdy zespół ma wąskie gardło. Czasem jest nim brak potencjalnych klientów, częściej jakość listy, zbyt późna kwalifikacja,
            słaby dostęp do grupy osób uczestniczących w zakupie, wolna wiadomość po spotkaniu albo brak wiedzy o tym,
            dlaczego transakcje stoją.
            Automatyzacja etapu, który nie jest wąskim gardłem, usprawnia fragment pracy, ale nie poprawia wyniku.
            <HL>Najpierw nazwij decyzję, którą chcesz podejmować szybciej lub lepiej</HL>.
        </Txt>
        <Table
            columns={[
                {header: 'Objaw', accessor: 'symptom'},
                {header: 'Możliwe ograniczenie', accessor: 'constraint'},
                {header: 'Pierwszy test AI', accessor: 'test'},
            ]}
            data={[
                {symptom: 'Dużo otwartych szans, mało wygranych', constraint: 'Za późne odrzucanie słabych szans', test: 'Analiza kryteriów kwalifikacji i luk w rozmowie rozpoznającej potrzeby'},
                {symptom: 'Mało odpowiedzi', constraint: 'Lista odbiorców lub przypuszczenie o problemie, a nie sam tekst', test: 'Porównanie grup i sygnałów zmiany przed tworzeniem wiadomości'},
                {symptom: 'Długi cykl', constraint: 'Brak ważnych osób albo niejasny proces decyzji', test: 'Mapa grupy zakupowej i najlepszego następnego pytania'},
                {symptom: 'CRM jest pusty', constraint: 'Praca administracyjna po rozmowie', test: 'Transkrypcja → pola CRM → zatwierdzenie'},
                {symptom: 'Nierówna jakość zespołu', constraint: 'Brak wspólnego standardu', test: 'Audyt rozmów względem jednej rubryki'},
                {symptom: 'Wiele prób bez zwrotu z inwestycji', constraint: 'Brak właściciela i warunków rozwinięcia lub zatrzymania', test: 'Jednostronicowa karta próby'},
            ]}
        />
        <PB/>
        <h2 className="toc">Automatyzuj decyzję, nie tylko czynność</h2>
        <Txt className="justify">
            Wiele organizacji zaczyna od tego, co łatwo pokazać na demonstracji: notatki, maila albo slajdu.
            Największy koszt często powstaje jednak wcześniej, przez zbyt późną lub nietrafną decyzję. Większą
            wartość może przynieść szybsze rozpoznanie właściwego konta, odchylenia cenowego, luki w discovery albo
            momentu, w którym trzeba przerwać pracę nad słabą szansą.
        </Txt>
        <Table
            columns={[
                {header: 'Warstwa', accessor: 'layer'},
                {header: 'Pytanie projektowe', accessor: 'question'},
                {header: 'Przykład wyniku', accessor: 'result'},
            ]}
            data={[
                {layer: 'Obserwacja', question: 'Co zmieniło się na rynku, koncie lub w rozmowie?', result: 'Nowy dostawca płatności, ruch ceny, nieobecny interesariusz'},
                {layer: 'Interpretacja', question: 'Co może to znaczyć i z jaką pewnością?', result: 'Hipoteza szansy albo ryzyka z dowodami'},
                {layer: 'Decyzja', question: 'Co robimy teraz, później albo wcale?', result: 'Priorytet firmy, alarm, pytanie, decyzja o dalszej pracy albo zakończeniu'},
                {layer: 'Działanie', question: 'Jaki krok jest dozwolony i odwracalny?', result: 'Szkic, zadanie w CRM, eskalacja do właściciela'},
                {layer: 'Uczenie', question: 'Czy decyzja okazała się trafna?', result: 'Etykieta wyniku i korekta reguły'},
            ]}
        />
        <h2 className="toc">Od ICP do hipotezy wartości</h2>
        <Txt className="justify">
            ICP to skrót od angielskiego „Ideal Customer Profile”, czyli profilu idealnego klienta. Nie powinien być
            tylko listą branż i wielkości firmy. Użyteczny profil łączy sytuację,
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
            qr={{id: 'strategy-account-research'}}
            title="Analiza firmy bez udawania pewności"
            prompt={`Przygotuj hipotezę rozmowy z firmą [FIRMA] dla rozwiązania [ROZWIĄZANIE].

Zasady:
- użyj wyłącznie źródeł opublikowanych w ostatnich 18 miesiącach, chyba że starsze źródło jest nadal obowiązującym dokumentem;
- oddziel FAKTY, WNIOSKI i PYTANIA;
- przy każdym fakcie podaj link i datę;
- nie zgaduj przychodów, technologii, problemów ani danych osobowych;
- wskaż 3 sygnały zmiany, 3 możliwe konsekwencje i 5 pytań do weryfikacji;
- zakończ sekcją „czego nie wiemy”.`}
        />
        <h2 className="toc">Kwalifikacja jako system decyzji</h2>
        <Txt className="justify">
            Lista szans sprzedaży łatwo zamienia się w rejestr aktywności. Gdy każdy kontakt dostaje podobną uwagę, zespół zwiększa
            liczbę ruchów, zamiast lepiej wykorzystywać czas. AI nie musi wtedy pisać kolejnego podsumowania. Może
            <HL>pomóc zespołowi oceniać szanse według tych samych, jawnych kryteriów</HL>.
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
                {criterion: 'Dopasowanie', evidence: 'Rozwiązujemy główne ograniczenie', warning: 'Wiele zmian na zamówienie przed dowodem wartości'},
            ]}
        />
        <Sidenote>
            Ocena punktowa nie powinna ukrywać braku danych. Zamiast „kontakt 72/100” pokaż ocenę każdego kryterium,
            cytat lub źródło, poziom pewności oraz pytanie, które może zmienić decyzję.
        </Sidenote>
        <AiPrompt
            qr={{id: 'strategy-qualification'}}
            title="Ocena szansy sprzedaży na podstawie jawnych kryteriów"
            prompt={`Oceń poniższą szansę sprzedaży B2B na podstawie transkryptu rozmowy i danych z CRM.

Kryteria: problem, wpływ biznesowy, priorytet, sposób podjęcia decyzji, gotowość do wdrożenia i dopasowanie naszej oferty.

Dla każdego kryterium:
1. przytocz dowód z rozmowy albo wpisz „brak danych”,
2. oddziel fakt od przypuszczenia,
3. oceń: potwierdzone / częściowo potwierdzone / niepotwierdzone,
4. zaproponuj jedno pytanie, które najlepiej uzupełni brak.

Na końcu zaproponuj decyzję: rozwijać szansę / uzupełnić dane / zakończyć pracę. Wyjaśnij ją bez używania jednej zbiorczej oceny punktowej. Nie zgaduj budżetu, terminu ani roli decyzyjnej.`}
        />
        <PB/>
        <h2 className="toc">Personalizacja to trafność, nie liczba zmiennych</h2>
        <Txt className="justify">
            Nazwa uczelni, ostatni post i informacja o hobby mogą nadać tekstowi osobisty ton, a jednocześnie obniżyć
            jego wiarygodność. Dobra personalizacja łączy obserwowalny sygnał biznesowy z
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
                {level: 'Procesowy', example: 'Zmiana CRM → pytanie o jakość przeniesienia danych i przyjęcie systemu przez zespół', assessment: 'Wymaga wiedzy branżowej'},
                {level: 'Ekonomiczny', example: 'Hipoteza wpływu na koszt, czas lub ryzyko', assessment: 'Najwyższa wartość, wymaga ostrożności'},
            ]}
        />
        <h2 className="toc">Rozmawiaj z całą grupą zakupową, nie tylko z jedną osobą</h2>
        <Txt className="justify">
            Zakup B2B jest decyzją grupową. LinkedIn w materiale z 2024 r. wskazywał średnio ponad 11 osób w procesie,
            podczas gdy sprzedawca był połączony zwykle z jedną lub dwiema. Liczba jest zależna od segmentu, ale sens
            prowadzi do praktycznego wniosku. AI może pomóc rozpisać role, interesy i brakujące rozmowy. Nie należy
            jednak wysyłać wszystkim tej samej wiadomości. Dyrektor finansowy, przyszły użytkownik i osoba
            odpowiedzialna za bezpieczeństwo oceniają zakup z innych powodów i potrzebują innych informacji.
        </Txt>
        <h2 className="toc">Tempo eksperymentów bez chaosu</h2>
        <Txt className="justify">
            Z pomocą AI poranny pomysł może wieczorem trafić do pierwszej próby rynkowej. Szybkość pomaga tylko wtedy,
            gdy zespół odróżnia prototyp od procesu produkcyjnego. Najpierw sprawdź potrzebę i komunikat. Dopiero potem
            dopracuj projekt, integracje i skalę. Przy materiałach wizualnych najpierw opisz paletę, typografię, układ
            oraz pozostałe zasady stylu, a następnie twórz serię w tym kontekście.
        </Txt>
        <ExperimentCycle/>
        <h2 className="toc">Wdrożenie obejmuje też ludzi</h2>
        <Txt className="justify">
            Sama subskrypcja nie zmienia sposobu pracy. Po uruchomieniu AI część osób używa jej intensywnie, część
            sporadycznie, a część nie zaczyna z powodu braku pewności, wiedzy lub kontekstu. Jeśli wdrożenie opiera się
            tylko na nagraniach i bibliotece materiałów, te różnice zwykle się utrwalają.
        </Txt>
        <NumberedList items={[
            {title: 'Wyrównaj minimum', description: <>Krótko przećwicz bezpieczeństwo danych, weryfikację wyniku i jeden wspólny przypadek.</>},
            {title: 'Zbieraj bóle, nie życzenia narzędziowe', description: <>Pytaj „gdzie tracisz czas lub jakość?”, nie „jakiego agenta chcesz?”.</>},
            {title: 'Pracuj na żywo', description: <>W czterotygodniowym cyklu zespół co tydzień buduje i testuje własny element procesu.</>},
            {title: 'Włącz lidera działu', description: <>Lider ustala cel, udostępnia dane i usuwa przeszkody. Szkolenie ma zmienić konkretny sposób pracy zespołu, a nie być osobnym spotkaniem organizowanym tylko przez dział HR.</>},
            {title: 'Zakończ pokazem wyniku', description: <>Każdy zespół pokazuje działający przypadek, wynik dotychczasowego procesu, błędy i decyzję o rozwinięciu albo zatrzymaniu próby.</>},
        ]}/>
        <Sidenote>
            Na początku można przyjąć 90% pracy na żywo i 10% materiałów pomocniczych. To zasada projektowa, nie stała
            naukowa. Uczestnik ma zbudować nawyk i działający element procesu, a nie tylko obejrzeć kurs.
        </Sidenote>
        <h2 className="toc">Strategia autonomii</h2>
        <Txt className="justify">
            Zaczynaj od trybu szkicu. Następnie pozwól AI proponować klasyfikacje i pola CRM. Automatyczne wykonanie
            włącz dopiero tam, gdzie błędy są tanie, wykrywalne i odwracalne. Wysoką autonomię rezerwuj dla procesu ze
            stałym nadzorem, limitami, oznaczaniem wersji i procedurą zatrzymania. <HL>Kontrola człowieka ma sens tylko wtedy,
            gdy człowiek ma czas, kompetencję i informację potrzebną do realnego zakwestionowania wyniku</HL>.
        </Txt>
    </Chapter>
)

export default Content;
