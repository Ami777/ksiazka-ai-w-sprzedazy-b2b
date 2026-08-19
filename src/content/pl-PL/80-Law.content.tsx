import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {CheckList} from "@/book-elements/elements/CheckList/CheckList.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {AutoQr} from "@/book-elements/elements/AutoQr/AutoQr.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Aspekty prawne',
            subtitle: 'AI Act, RODO, komunikacja elektroniczna i prawa do treści w codziennym procesie sprzedaży.',
        }}
        colorSchema={{accent: '#263238', textOnAccent: '#ffffff', lightBg: '#e7ecee'}}
    >
        <h2 className="toc">Stan prawny trzeba datować</h2>
        <Txt className="justify">
            Ten rozdział odzwierciedla stan zweryfikowany 10 sierpnia 2026 r. AI Act jest wdrażany etapami, Komisja
            opublikowała nowe wytyczne dotyczące transparentności, a AI Omnibus, który wszedł w życie 27 lipca 2026 r.,
            zmienił część obowiązków i harmonogram systemów wysokiego ryzyka. Zawsze sprawdź aktualny tekst aktu,
            przepisy krajowe i konkretny kontekst. <HL>„AI w sprzedaży”
            nie jest jedną kategorią prawną</HL>: inne obowiązki dotyczą szkicu notatki, inne chatbota, a jeszcze inne
            oceny pracownika lub automatycznej decyzji o osobie.
        </Txt>
        <Table
            columns={[
                {header: 'Warstwa prawa', accessor: 'law'},
                {header: 'Pytanie w procesie sprzedaży', accessor: 'question'},
            ]}
            data={[
                {law: 'RODO', question: 'Czy przetwarzamy dane osoby, na jakiej podstawie, w jakim celu i przez kogo?'},
                {law: 'Prawo komunikacji elektronicznej', question: 'Czy wolno użyć e-maila, telefonu lub automatu do informacji handlowej/marketingu?'},
                {law: 'AI Act', question: 'Jaka jest rola firmy, poziom ryzyka, przejrzystość, nadzór i poziom kompetencji zespołu w zakresie AI?'},
                {law: 'Prawo pracy', question: 'Czy AI monitoruje lub ocenia pracownika i jak wpływa na jego sytuację?'},
                {law: 'Własność intelektualna i dobra osobiste', question: 'Czy wolno użyć wejścia i wyniku, marki, twarzy, głosu lub referencji?'},
                {law: 'Umowy i tajemnica przedsiębiorstwa', question: 'Czy klient, pracownik i dostawca pozwalają na takie użycie danych?'},
            ]}
        />
        <h2 className="toc">Pięć pytań przed analizą zgodności</h2>
        <NumberedList items={[
            {title: 'Co robi system?', description: <>Opisz czynność i rezultat bez marketingowych nazw: „wyciąga pola z transkryptu”, „wybiera odbiorców”, „wysyła wiadomość”.</>},
            {title: 'Na kim oddziałuje?', description: <>Prospekt, klient, pracownik, osoba kontaktowa, konsument lub całe przedsiębiorstwo.</>},
            {title: 'Jakie dane płyną?', description: <>Źródło, zakres, wrażliwość, odbiorcy, miejsce przetwarzania, czas przechowywania i dalsze wykorzystanie.</>},
            {title: 'Kto decyduje?', description: <>Dostawca, administrator, podmiot przetwarzający, użytkownik, człowiek zatwierdzający lub system wykonujący akcję.</>},
            {title: 'Jaki jest skutek błędu?', description: <>Nietrafny szkic, spam, utrata szansy, dyskryminacja, szkoda finansowa, naruszenie prywatności lub prawa pracownika.</>},
        ]}/>

        <PB/>
        <h2 className="toc">RODO: dane zawodowe nadal mogą być osobowe</h2>
        <Txt className="justify">
            Imię, służbowy e-mail, stanowisko, profil społecznościowy, głos, treść rozmowy i ocena zachowania mogą
            odnosić się do zidentyfikowanej osoby. To, że informacja jest publiczna albo dotyczy pracy, nie wyłącza
            RODO. Potrzebujesz celu, podstawy prawnej, minimalizacji, informacji dla osoby, retencji, bezpieczeństwa i
            realizacji praw. Prawnie uzasadniony interes z art. 6 ust. 1 lit. f nie jest hasłem. Wymaga testu celu,
            niezbędności i równowagi.
        </Txt>
        <Table
            columns={[
                {header: 'Zasada', accessor: 'principle'},
                {header: 'Praktyka', accessor: 'practice'},
                {header: 'Antywzorzec', accessor: 'anti'},
            ]}
            data={[
                {principle: 'Celowość', practice: 'Osobny cel dla analizy, komunikacji i oceny rozmowy', anti: '„Może kiedyś przyda się AI”'},
                {principle: 'Minimalizacja', practice: 'Do modelu trafiają tylko pola potrzebne do zadania', anti: 'Pełny eksport CRM'},
                {principle: 'Prawidłowość', practice: 'Źródło, data, korekta i obsługa sprzeciwu', anti: 'Automatyczne utrwalanie enrichmentu'},
                {principle: 'Ograniczenie przechowywania', practice: 'Terminy dla zapisów rozmów, poleceń, dzienników i szkiców', anti: 'Przechowywanie bez końca'},
                {principle: 'Integralność i poufność', practice: 'Role, firmowe logowanie, szyfrowanie, dzienniki i usuwanie zbędnych danych', anti: 'Wspólne konto i kopiowanie do prywatnego czatu'},
                {principle: 'Rozliczalność', practice: 'Rejestr procesu, testy, umowy, ocena ryzyka i decyzje', anti: 'Zrzut ekranu jako jedyny dowód'},
            ]}
        />
        <Sidenote>
            EDPB w Opinii 28/2024 podkreśla, że anonimowość modelu ocenia się indywidualnie. Model jest anonimowy tylko
            wtedy, gdy identyfikacja osób z danych treningowych i wydobycie ich danych przez zapytania są bardzo mało
            prawdopodobne. Sama nazwa „model anonimowy” nie wystarcza.
        </Sidenote>
        <h2 className="toc">Administrator, podmiot przetwarzający i dostawca modelu</h2>
        <Txt className="justify">
            Firma decydująca, po co analizuje rozmowy lub dane prospektów, zwykle pozostaje administratorem. Dostawca
            aplikacji może być podmiotem przetwarzającym dla określonej usługi, ale jego własne cele mogą zmieniać tę rolę. Sprawdź umowę
            powierzenia, dalsze podmioty przetwarzające, transfer poza EOG, retencję, trening na danych, obsługę żądań i usunięcie po
            zakończeniu. Weryfikuj konkretny plan produktu. Wersja bezpłatna, indywidualna i firmowa nie muszą mieć tych
            samych zasad.
        </Txt>
        <h2 className="toc">Profilowanie i decyzje z istotnym skutkiem</h2>
        <Txt className="justify">
            Punktowa ocena firmy nie zawsze uruchamia art. 22 RODO. Jednak gdy wynik odnosi się do osoby i
            stanowi podstawę decyzji wyłącznie automatycznej wywołującej skutki prawne lub podobnie istotne, potrzebna
            jest odrębna analiza ograniczeń, wyjątków i zabezpieczeń. Niezależnie od art. 22 zachowaj przejrzystość,
            możliwość korekty i kontrolę stronniczości. Szczególnej ostrożności wymagają dane szczególnych kategorii,
            wnioskowanie o cechach oraz łączenie wielu źródeł.
        </Txt>
        <PB/>
        <h2 className="toc">DPIA i testy przed wdrożeniem</h2>
        <Txt className="justify">
            Ocena skutków dla ochrony danych (DPIA) jest wymagana, gdy rodzaj przetwarzania prawdopodobnie powoduje
            wysokie ryzyko dla praw i wolności. Nowa technologia, systematyczne monitorowanie, profilowanie, duża skala
            lub wrażliwe dane zwiększają prawdopodobieństwo takiej oceny. Nawet gdy formalny próg nie jest spełniony,
            krótka ocena ryzyka pomaga wykazać rozliczalność.
        </Txt>

        <h2 className="toc">Nagranie i transkrypcja rozmowy</h2>
        <Txt className="justify">
            Narzędzia do analizy rozmów przetwarzają nie tylko „notatkę”, lecz głos, treść wypowiedzi,
            nazwiska, stanowiska, informacje o firmie, a czasem dane szczególnych kategorii ujawnione mimochodem.
            Przed spotkaniem ustal cel, podstawę prawną, sposób poinformowania, zakres dostępu, retencję, podprocesorów
            i transfer danych. Zapewnij realną alternatywę dla osoby, która nie chce nagrania, na przykład notatkę
            handlowca bez rejestracji audio.
        </Txt>
        <Sidenote>
            Automatyczna analiza proporcji mówienia, pytań lub realizacji planu rozmowy może wspierać rozwój handlowca. Nie wyciągaj z
            tonu głosu wniosków o szczerości, stresie czy emocjach pracownika. Poza słabą wiarygodnością takiego
            wnioskowania AI Act szczególnie ogranicza systemy rozpoznawania emocji w miejscu pracy.
        </Sidenote>

        <PB/>
        <h2 className="toc">AI Act: co jest istotne dla sprzedaży</h2>
        <Table
            columns={[
                {header: 'Data stosowania', accessor: 'date'},
                {header: 'Zakres', accessor: 'scope'},
            ]}
            data={[
                {date: '2 lutego 2025', scope: 'Zaczęły obowiązywać zakazane praktyki i wymóg wspierania kompetencji personelu w zakresie AI. AI Omnibus zmienił brzmienie tego wymogu w lipcu 2026 r.'},
                {date: '2 sierpnia 2025', scope: 'Zasady zarządzania i obowiązki dostawców modeli ogólnego przeznaczenia.'},
                {date: '2 sierpnia 2026', scope: 'Między innymi obowiązki przejrzystości z art. 50 oraz pełniejsze egzekwowanie obowiązków dotyczących modeli AI ogólnego przeznaczenia.'},
                {date: '2 grudnia 2027', scope: 'Systemy wysokiego ryzyka z obszarów wskazanych w załączniku III.'},
                {date: '2 sierpnia 2028', scope: 'Systemy wysokiego ryzyka wbudowane w produkty regulowane wskazane w załączniku I.'},
            ]}
        />
        <Txt className="justify">
            AI Omnibus zmienił art. 4, ale nie usunął obowiązku. Dostawcy i firmy używające systemów AI nadal mają
            podejmować działania wspierające kompetencje personelu oraz innych osób obsługujących te systemy. Zakres
            działań trzeba dopasować do wiedzy, doświadczenia, wykształcenia, szkolenia i sytuacji, w której działa AI.
            Firma nie musi zagwarantować określonego poziomu wiedzy u każdej osoby. Zespół zatwierdzający wyniki AI
            powinien jednak umieć rozpoznawać zmyślone informacje, dane osobowe, ograniczenia automatyzacji, zasady
            kanałów, potrzebę przekazania sprawy oraz wpływ błędu na klienta.
        </Txt>
        <h3 className="toc">Praktyki zakazane i kontekst pracowniczy</h3>
        <Txt className="justify">
            AI Act zakazuje między innymi określonych manipulacyjnych lub zwodniczych technik powodujących znaczącą
            szkodę. Dla zarządzania sprzedażą szczególnie istotny jest zakaz używania systemów rozpoznawania emocji w
            miejscu pracy, z wąskimi wyjątkami medycznymi i bezpieczeństwa. Narzędzie może oceniać, czy handlowiec
            zadał wymagane pytanie, ale deklaracja „wykryliśmy stres, szczerość lub entuzjazm z głosu” wymaga czerwonego
            światła i specjalistycznej analizy.
        </Txt>
        <center>
            <AutoQr
                id="ai-act"
                url="https://eur-lex.europa.eu/eli/reg/2024/1689/oj?locale=pl"
                className="w-1/5"
                refInfo="AI Act — tekst rozporządzenia w EUR-Lex"
            />
        </center>

        <h2 className="toc">Prawa do wejścia i wyniku</h2>
        <Txt className="justify">
            Możliwość technicznego wygenerowania grafiki lub tekstu nie rozstrzyga praw do publikacji. Sprawdź licencję
            modelu, prawa do materiałów wejściowych, regulamin banku zdjęć, znaki towarowe, wizerunek i dobra osobiste.
            Celowe klonowanie charakterystycznego stylu żyjącego twórcy albo podszywanie się pod markę może tworzyć
            ryzyko nawet wtedy, gdy pojedynczy parametr — na przykład kolor — nie jest chroniony. Przy referencjach i
            logotypach potrzebujesz prawdziwej zgody oraz zgodnego kontekstu.
        </Txt>

        <h2 className="toc">Lista kontrolna umowy z dostawcą</h2>
        <CheckList qr={{id: 'law-vendor-contract'}} items={[
            {title: 'Role i cele', description: 'Kto jest administratorem lub podmiotem przetwarzającym i czy dostawca używa danych do własnych celów?'},
            {title: 'Uczenie i czas przechowywania', description: 'Czy treści uczą model, jak długo istnieją i jak wymusić usunięcie?'},
            {title: 'Lokalizacja i transfer', description: 'Gdzie są dane, jakie mechanizmy transferu i dalsze podmioty przetwarzające?'},
            {title: 'Bezpieczeństwo', description: 'Firmowe logowanie, dodatkowe potwierdzenie logowania, role, szyfrowanie, dzienniki, oddzielenie danych klientów i obsługa incydentu.'},
            {title: 'Prawa osób', description: 'Dostęp, sprostowanie, usunięcie, sprzeciw i możliwość odnalezienia danych.'},
            {title: 'Własność i poufność', description: 'Prawa do materiałów wejściowych i wyniku, tajemnica, odpowiedzialność za roszczenia i zakazane użycia.'},
            {title: 'Zmiana usługi', description: 'Powiadomienie o zmianach modelu, podprocesorów, funkcji i regulaminu.'},
            {title: 'Wyjście', description: 'Eksport, usunięcie, potwierdzenie i ciągłość procesu po zakończeniu.'},
        ]}/>
        <h2 className="toc">Minimalny pakiet zarządzania AI</h2>
        <CheckList qr={{id: 'law-governance'}} items={[
            {title: 'Rejestr systemów i zastosowań', description: 'Właściciel, cel, dane, dostawca, użytkownicy i poziom samodzielności.'},
            {title: 'Klasyfikacja ryzyka', description: 'Wpływ błędu, wykrywalność, odwracalność i osoby dotknięte.'},
            {title: 'Polityka danych', description: 'Co wolno wklejać, anonimizować, przechowywać i udostępniać.'},
            {title: 'Kompetencje zespołu', description: 'Szkolenie dopasowane do roli, sprawdzenie wiedzy i aktualizacje mimo niewiążącego statusu obowiązku kompetencji w zakresie AI.'},
            {title: 'Próby i nadzór', description: 'Zestaw sprawdzonych przykładów, ograniczenia bezpieczeństwa, próbki, incydenty i zmiany jakości w czasie.'},
            {title: 'Nadzór i odwołanie', description: 'Kto zatwierdza, jak zgłosić błąd i jak zatrzymać system.'},
            {title: 'Przegląd prawny', description: 'RODO, Prawo komunikacji elektronicznej, AI Act, prawo pracy, własność intelektualna i umowy dla konkretnego procesu.'},
        ]}/>
        <Sidenote>
            Ten rozdział jest mapą pytań, nie indywidualną poradą. Wątpliwości interpretacyjne są sygnałem do
            zatrzymania automatyzacji, opisania stanu faktycznego i konsultacji z prawnikiem właściwej specjalizacji.
        </Sidenote>
    </Chapter>
)

export default Content;
