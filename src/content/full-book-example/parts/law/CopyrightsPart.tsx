import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";

export const CopyrightsPart = () => (
    <>
        <h2 className="toc">Prawa autorskie</h2>
        <Txt className="justify">
            Jak za chwilę zobaczysz, sprawy, które tu poruszam, są bardzo ważne, a nawet kluczowe. Od nich może
            zależeć powodzenie w działaniu jako freelancer lub podczas budowania startupu.
        </Txt>
        <Txt className="justify">
            Sytuacja prawna dotycząca praw autorskich do kodu generowanego przez AI jest złożona i ewoluuje. Obecnie,
            generalnie przeważa pogląd, że kod wygenerowany wyłącznie przez AI nie podlega ochronie praw autorskich,
            ponieważ wymaga się udziału człowieka w procesie twórczym. Niemniej jednak istnieją pewne niuanse i różnice
            w podejściu w różnych krajach.
        </Txt>

        <Sidenote>
            Nadal nie ma na ten moment jednoznacznych odpowiedzi co do kwestii praw autorskich. Wszystkie informacje tu zawarte
            są zgodne z najlepszą wiedzą autora i aktualne na dzień dzisiejszy. Wciąż czekamy na pierwsze orzeczenia
            i wyroki w tej sprawie.
        </Sidenote>

        <PB/>
        <h3>Ogólne zasady</h3>

        <NumberedList
            items={[
                {
                    title: 'Wymóg autorstwa ludzkiego',
                    description: 'Większość jurysdykcji, w tym Stany Zjednoczone i kraje Unii Europejskiej, stoi na stanowisku, że prawa autorskie przysługują jedynie dziełom stworzonym przez ludzi. Oznacza to, że kod wygenerowany wyłącznie przez AI, bez znaczącego wkładu twórczego człowieka, nie jest chroniony prawem autorskim.'
                },
                {
                    title: 'Brak ochrony dla idei',
                    description: 'Prawo autorskie chroni konkretne wyrażenie idei, a nie same idee. W przypadku generowania kodu przez AI, użytkownik zazwyczaj wprowadza jedynie ogólne instrukcje (prompt), a AI generuje kod na podstawie algorytmów i danych treningowych. Użytkownik nie ma bezpośredniej kontroli nad generowanym kodem, dlatego nie można mówić o jego autorstwie.'
                },
                {
                    title: 'Modyfikacje przez człowieka',
                    description: 'Jeśli człowiek dokona znaczących modyfikacji w kodzie wygenerowanym przez AI, to te zmiany mogą podlegać ochronie praw autorskich. Ochrona obejmuje jednak tylko te konkretne modyfikacje, a nie cały kod wygenerowany przez AI.'
                },

            ]}
        />

        <PB/>
        <h3>Wyjątki i niuanse</h3>

        <NumberedList
            items={[
                {
                    title: 'Chiny',
                    description: 'W Chinach istnieje orzecznictwo, które dopuszcza możliwość ochrony praw autorskich dla dzieł generowanych przez AI, jeśli można wykazać, że w procesie tworzenia istniał "wkład intelektualny" człowieka, np. w postaci doboru danych wejściowych i konfiguracji algorytmu. Niemniej jednak podejście to jest analizowane indywidualnie dla każdego przypadku i nie stanowi ogólnej zasady.'
                },
                {
                    title: 'Wystarczający wkład ludzki',
                    description: 'U.S. Copyright Office podkreśla, że AI-assisted prace mogą być chronione prawami autorskimi, jeśli wykażą znaczną ludzką kreatywność. Dotyczy to sytuacji, w których artyści modyfikują lub kreatywnie aranżują treści generowane przez AI w zauważalny sposób. Jednakże samo nakazanie systemowi AI wygenerowania obrazu lub tekstu nie spełnia progu ochrony.'
                },
                {
                    title: 'Kwestia danych treningowych AI',
                    description: 'Istotnym problemem jest wykorzystywanie materiałów chronionych prawem autorskim do trenowania modeli AI. Wiele modeli AI jest trenowanych na ogromnych zbiorach danych pobranych z Internetu, które często zawierają treści chronione prawem autorskim. Kwestia, czy takie wykorzystanie jest dozwolone (np. w ramach "dozwolonego użytku"), jest przedmiotem sporów sądowych.'
                },

            ]}
        />

        <PB/>

        <Txt className="justify">
            Zauważ proszę, że mimo braku zgodności, wiele wskazuje na to, że kwestia praw autorskich do kodu generowanego przez AI jest co najmniej problematyczna.
        </Txt>
        <Txt className="justify">
            Należy zachować ostrożność w korzystaniu z kodu generowanego przez AI w projektach komercyjnych. Istnieje ryzyko, że kod wygenerowany przez AI może naruszać prawa autorskie osób trzecich, jeśli AI został wytrenowany na danych zawierających takie chronione elementy.
        </Txt>
        <Txt className="justify">
            W przypadku korzystania z AI do generowania kodu, warto dokumentować wkład człowieka w proces tworzenia, aby w razie potrzeby móc wykazać, że kod zawiera elementy podlegające ochronie praw autorskich.
        </Txt>
        <Sidenote>
            Prawo autorskie w kontekście AI jest obszarem dynamicznie zmieniającym się. Warto śledzić najnowsze orzeczenia sądowe i zmiany w przepisach, aby być na bieżąco z aktualnymi regulacjami.
        </Sidenote>
        <Txt className="justify">
            Przyjrzyjmy się teraz, na co to dokładnie wpływa i jakie mogą z tego płynąć implikacje.
        </Txt>

        <PB/>

        <h3>Sprzedaż firmy i prawa własności intelektualnej (IP)</h3>

        <NumberedList
            items={[
                {
                    title: 'Istota problemu',
                    description: 'Jeśli planujesz zbudować startup oparty na kodzie generowanym przez AI i w przyszłości go sprzedać lub pozyskać inwestorów, brak jasnych praw własności intelektualnej (IP) może stanowić poważny problem. Inwestorzy i nabywcy bardzo dokładnie analizują kwestie IP, a brak możliwości wykazania, że firma posiada prawa do kluczowego kodu, może znacząco obniżyć wartość startupu lub wręcz uniemożliwić transakcję.'
                },
                {
                    title: 'Dlaczego to jest ważne',
                    description: 'Inwestorzy i nabywcy chcą mieć pewność, że nikt nie będzie mógł zakwestionować prawa firmy do wykorzystywania i rozwijania technologii, na której opiera się jej działalność. Jeśli kod generowany przez AI nie jest chroniony prawem autorskim, konkurencja może swobodnie kopiować i wykorzystywać ten kod, co podważa przewagę konkurencyjną startupu.'
                },
                {
                    title: 'Rekomendacje',
                    description: 'Należy starannie dokumentować cały proces tworzenia kodu, w tym wszelkie modyfikacje i ulepszenia wprowadzone przez ludzi. Warto również rozważyć alternatywne sposoby ochrony innowacji, takie jak patenty na unikalne algorytmy lub procesy biznesowe, które wykorzystują kod generowany przez AI.'
                },
            ]}
        />

        <PB/>

        <h3>Zatrudnianie pracowników i ochrona know-how</h3>

        <NumberedList
            items={[
                {
                    title: 'Istota problemu',
                    description: 'W przypadku zatrudniania programistów do pracy z kodem generowanym przez AI, istnieje ryzyko, że po odejściu z firmy będą mogli swobodnie wykorzystywać tę wiedzę i kod w swojej nowej pracy lub własnych projektach. Brak praw autorskich do kodu generowanego przez AI utrudnia ochronę know-how firmy.'
                },
                {
                    title: 'Dlaczego to jest ważne',
                    description: 'Firmy inwestują znaczne środki w rozwój i optymalizację kodu generowanego przez AI. Utrata kontroli nad tym kodem może prowadzić do utraty przewagi konkurencyjnej i ujawnienia poufnych informacji konkurencji.'
                },
                {
                    title: 'Rekomendacje',
                    description: 'W umowach o pracę warto zawrzeć klauzule o poufności i zakazie konkurencji, które będą chronić know-how firmy. Należy również wprowadzić odpowiednie procedury bezpieczeństwa, które ograniczą dostęp pracowników do kluczowego kodu i danych.'
                },
            ]}
        />

        <PB/>

        <h3>Świadczenie usług i przekazywanie praw autorskich</h3>

        <NumberedList
            items={[
                {
                    title: 'Istota problemu',
                    description: 'Jeśli jako freelancer lub firma świadczysz usługi tworzenia stron internetowych lub innych aplikacji z wykorzystaniem AI, możesz napotkać trudności z przekazaniem praw autorskich klientom. Standardowe umowy przekazania praw autorskich mogą być nieważne w odniesieniu do kodu wygenerowanego przez AI.'
                },
                {
                    title: 'Dlaczego to jest ważne',
                    description: 'Klienci oczekują, że po zapłaceniu za usługę będą mieli pełne prawa do stworzonego dla nich kodu. Brak możliwości przekazania praw autorskich może prowadzić do sporów prawnych i utraty reputacji.'
                },
                {
                    title: 'Rekomendacje',
                    description: 'Należy jasno informować klientów o ograniczeniach związanych z prawami autorskimi do kodu generowanego przez AI. W umowach można zawrzeć klauzule, które precyzują, jakie prawa klient otrzymuje do kodu, a jakie pozostają po stronie wykonawcy. Warto również rozważyć udzielenie klientom licencji na korzystanie z kodu, zamiast przekazywania praw autorskich.'
                },
            ]}
        />

        <PB/>

        <h3>Ryzyko naruszenia praw autorskich osób trzecich</h3>

        <NumberedList
            items={[
                {
                    title: 'Istota problemu',
                    description: 'Modele AI są często trenowane na ogromnych zbiorach danych pobranych z Internetu, które mogą zawierać treści chronione prawem autorskim. Istnieje ryzyko, że kod generowany przez AI będzie naruszał prawa autorskie osób trzecich, jeśli AI został wytrenowany na danych zawierających takie chronione elementy.'
                },
                {
                    title: 'Dlaczego to jest ważne',
                    description: 'Naruszenie praw autorskich może prowadzić do kosztownych sporów sądowych i konieczności zapłaty odszkodowań.'
                },
                {
                    title: 'Rekomendacje',
                    description: 'Należy starannie sprawdzać kod generowany przez AI pod kątem potencjalnych naruszeń praw autorskich. Warto również korzystać z narzędzi, które pomagają w identyfikacji fragmentów kodu, które mogą być podobne do istniejących dzieł chronionych prawem autorskim.'
                },
            ]}
        />
    </>
)