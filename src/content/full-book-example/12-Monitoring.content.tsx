import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {TitleWithFullscreenBg} from "@/book-elements/elements/TitleWithFullscreenBg/TitleWithFullscreenBg.tsx";
import {Img} from "@/book-elements/elements/Img/Img.tsx";
import {Tips} from "@/book-elements/elements/Tips/Tips.tsx";
import {AutoQr} from "@/book-elements/elements/AutoQr/AutoQr.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";
import {CheckList} from "@/book-elements/elements/CheckList/CheckList.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Monitoring i analityka aplikacji',
            subtitle: 'Kiedy już działa, jest bezpiecznie, trzymaj rękę na pulsie'
        }}
        bookmark={{
            title: 'Monitoring i analityka',
        }}
        colorSchema={{
            accent: '#8c3c05',
            textOnAccent: 'white',
            lightBg: '#efdfd8',
        }}
    >
        <h2>Monitoring aplikacji</h2>

        <Txt className="justify">
            Monitoring jest bardzo istotną częścią utrzymywania aplikacji. Gratulacje, Twoja aplikacja działa! Ale to
            dopiero początek. Teraz warto dowiedzieć się, jak użytkownicy z niej korzystają, czy wszystko działa
            poprawnie i czy nie pojawiają się żadne błędy.
        </Txt>

        <Txt className="justify">
            Właśnie do tego służą narzędzia monitorowania. Dzięki nim <HL>możesz na bieżąco śledzić stan swojej
            aplikacji i reagować na ewentualne problemy</HL>. To odróżnia domorosłych startuperów od profesjonalistów –
            ci drudzy nie tylko uruchamiają aplikację, ale również aktywnie monitorują jej działanie.
        </Txt>

        <Txt className="justify">
            Istnieje wiele narzędzi do monitorowania aplikacji, każde z nich oferuje unikalne funkcje i możliwości.
            Poniżej znajdziesz porównanie kilku popularnych narzędzi, które pomogą Ci wybrać to najlepsze dla Twoich
            potrzeb.
        </Txt>

        <Table
            columns={[
                {
                    header: 'Narzędzie',
                    accessor: 'tool',
                },
                {
                    header: 'Opis',
                    accessor: 'description',
                },
                {
                    header: 'Zastosowanie',
                    accessor: 'useCases',
                },
            ]}
            data={[
                {
                    tool: 'Google Analytics',
                    description: 'Najpopularniejsze narzędzie do analizy ruchu na stronie internetowej. Pozwala śledzić zachowanie użytkowników, źródła ruchu i konwersje.',
                    useCases: 'Analiza ruchu na stronie, optymalizacja konwersji, śledzenie kampanii marketingowych.',
                },
                {
                    tool: 'Grafana',
                    description: 'Platforma do wizualizacji danych z różnych źródeł, takich jak bazy danych, systemy monitoringu i aplikacje. Pozwala tworzyć dashboardy z metrykami, logami i alertami, co ułatwia szybkie reagowanie na problemy.',
                    useCases: 'Monitorowanie serwerów, aplikacji, sieci, wizualizacja danych z baz danych, tworzenie dashboardów dla zespołów.',
                },
                {
                    tool: 'PostHog',
                    description: 'Platforma do analizy produktów, która łączy w sobie analitykę, sesje nagrywania i testowanie A/B. Pozwala zrozumieć zachowanie użytkowników i optymalizować produkt na podstawie danych.',
                    useCases: 'Analiza zachowania użytkowników, identyfikacja problemów w produkcie, testowanie nowych funkcji, optymalizacja konwersji.',
                },
                {
                    tool: 'Sentry',
                    description: 'Narzędzie do monitorowania błędów w aplikacjach, które pozwala na szybkie wykrywanie i naprawianie problemów. Obsługuje wiele języków programowania i frameworków, oferuje integracje z popularnymi platformami.',
                    useCases: 'Monitorowanie błędów w aplikacjach webowych, mobilnych i desktopowych, śledzenie wyjątków, analiza przyczyn błędów.',
                },
                {
                    tool: 'DataDog',
                    description: 'Kompleksowa platforma do monitorowania i analizy, która oferuje monitorowanie infrastruktury, aplikacji, logów i bezpieczeństwa. Pozwala na zbieranie danych z różnych źródeł i wizualizowanie ich w postaci dashboardów.',
                    useCases: 'Monitorowanie infrastruktury, aplikacji, logów, bezpieczeństwa, analiza wydajności, alertowanie o problemach.',
                },
                {
                    tool: 'New Relic',
                    description: 'Platforma do monitorowania wydajności aplikacji (APM), która pozwala na identyfikację wąskich gardeł i optymalizację kodu. Oferuje szczegółowe informacje o czasie odpowiedzi, zużyciu zasobów i błędach.',
                    useCases: 'Monitorowanie wydajności aplikacji, identyfikacja wąskich gardeł, optymalizacja kodu, analiza transakcji.',
                },
            ]}
        />

        <Txt className="justify">
            Być może zauważyłeś, że narzędzia wymienione wyżej służą do różnych celów. Każde z nich może być przydatne,
            ale jeśli miałbym coś polecić, zacząłbym od "Świętej Trójcy" najważniejszych rzeczy:
        </Txt>

        <NumberedList
            items={[
                {
                    title: 'Analityka produktowa i zachowań użytkowników',
                    description: 'Zrozumienie, jak użytkownicy korzystają z Twojej aplikacji, jest kluczowe do jej rozwoju. Dzięki temu wiesz, co działa, co nie, i gdzie warto wprowadzić zmiany.',
                },
                {
                    title: 'Monitorowanie zużycia zasobów i działania aplikacji',
                    description: 'Śledzenie zużycia zasobów (np. procesora, pamięci) i ogólnego działania aplikacji pomaga w optymalizacji i zapobieganiu awariom.',
                    pb: true,
                },
                {
                    title: 'Logowanie błędów i informacji o problemach',
                    description: 'Wiedza o tym, kiedy i gdzie pojawiają się błędy, pozwala na szybką reakcję i naprawę, zanim dotknie to większej liczby użytkowników.',
                },
            ]}
        />

        <Sidenote>
            Kolejne rozdziały nie będą zawierały instrukcji krok po kroku, ze względu na to, że zbyt wiele zależy od
            technologii i sposobu hostowania aplikacji. Nie przejmuj się - <HL>narzędzia te oferują bardzo proste
            wprowadzenie i konfigurację</HL> gdy tylko się zarejestrujesz!
        </Sidenote>

        <TitleWithFullscreenBg breakBefore Icon={({className}: { className?: string }) => <Img src="/posthog.svg"
                                                                                               className={className}/>}>
            <span className="toc">Analityka</span>: PostHog
            <center className="absolute w-full mt-10">
                <Img src="/posthog_dashboard.png" className="h-[350px] w-auto" screen/>
            </center>
            <div className="h-[100px]">&nbsp;</div>
        </TitleWithFullscreenBg>

        <Txt className="justify mt-[325px]">
            Zdecydowanie nadal najpopularniejszym wyborem do analityki ruchu i zachowania użytkowników pozostaje <HL>Google
            Analytics.</HL> To oczywiście świetne narzędzie, które warto mieć! Zakładam jednak, że możesz już z niego
            skorzystać. Niezależnie od tego, czy już z niego korzystasz, warto zainteresować się nowym PostHogiem.
        </Txt>

        <Txt className="justify">
            PostHog to <HL>kompleksowa platforma analityczna typu open source</HL>, zaprojektowana z myślą o inżynierach
            i zespołach produktowych, pragnących lepiej zrozumieć zachowanie użytkowników oraz usprawnić swoje produkty.
            Dzięki szerokiemu wachlarzowi funkcji, elastycznemu modelowi cenowemu oraz pozytywnym opiniom użytkowników,
            PostHog wyróżnia się na tle konkurencji jako narzędzie warte rozważenia.
        </Txt>

        <PB/>

        <center><AutoQr id="posthog" className="w-1/5" url="https://posthog.com/"/></center>

        <Tips title="Główne funkcje PostHog"
              tips={[
                  'Analiza produktu: Umożliwia śledzenie i analizowanie zachowań użytkowników w czasie rzeczywistym, co pozwala na podejmowanie świadomych decyzji opartych na danych.',
                  'Nagrywanie sesji: Funkcja ta pozwala na rejestrowanie i odtwarzanie sesji użytkowników, co jest nieocenione przy identyfikacji problemów z użytecznością oraz optymalizacji interfejsu.',
                  'Feature flags: Dzięki tej funkcji zespoły mogą kontrolować wdrażanie nowych funkcji, przeprowadzać testy A/B oraz stopniowo wprowadzać zmiany bez konieczności pełnego wdrożenia.',
                  'Eksperymenty: PostHog umożliwia przeprowadzanie eksperymentów i testów wielowariantowych, co wspiera optymalizację produktu na podstawie rzeczywistych danych.',
                  'Ankiety: Pozwalają na zbieranie opinii od użytkowników bezpośrednio w aplikacji, co dostarcza cennych informacji zwrotnych na temat ich doświadczeń.',
                  'Integracja z hurtowniami danych: Umożliwia synchronizację danych z innymi narzędziami i platformami, co zapewnia spójność i dostępność informacji w całym ekosystemie firmy.',
              ]}/>

        <Txt className="justify">
            PostHog oferuje <HL>elastyczny model cenowy oparty na zużyciu</HL>, z hojnym darmowym planem, który
            zaspokaja potrzeby ponad 90% firm korzystających z platformy. Darmowy plan obejmuje m.in. 1 milion zdarzeń
            analitycznych, 5 tysięcy nagrań sesji oraz 250 odpowiedzi w ankietach miesięcznie. W miarę wzrostu potrzeb,
            użytkownicy mogą przejść na płatne plany, których ceny są konkurencyjne w porównaniu z innymi narzędziami na
            rynku. Co ważne, PostHog zapewnia pełną przejrzystość cenową, eliminując konieczność kontaktu z działem
            sprzedaży w celu uzyskania szczegółowych informacji.
        </Txt>

        <Txt className="justify">
            Decydując się na PostHog, zyskujesz <HL>kompleksowe narzędzie do analizy produktu, które integruje wiele
            funkcji w jednej platformie</HL>, eliminując potrzebę korzystania z wielu oddzielnych narzędzi. Elastyczny
            model cenowy, w tym hojny darmowy plan, sprawia, że jest to rozwiązanie dostępne zarówno dla małych
            startupów, jak i dużych przedsiębiorstw. Dodatkowo, otwarty kod źródłowy oraz możliwość samodzielnego
            hostowania gwarantują pełną kontrolę nad danymi i bezpieczeństwem. Pozytywne opinie użytkowników
            potwierdzają skuteczność i wartość, jaką PostHog wnosi do procesu analizy i optymalizacji produktów
            cyfrowych.
        </Txt>

        <Txt className="justify">
            Jeżeli zdecydujesz się wykorzystać tę platformę analityki (lub jakąkolwiek inną) - poproś AI, aby Twoja
            aplikacja logowała wszelkie istotne biznesowo informacje. Dopiero wtedy zyskasz cenne dane!
        </Txt>

        <AiPrompt
            qr={{id: 'posthog-business-events'}}
            prompt={
                `Przejrzyj cały kod źródłowy aplikacji i zidentyfikuj wszystkie istotne zdarzenia biznesowe, takie jak:  
- logowanie użytkownika  
- rejestracja konta  
- zakup (purchase)  
- anulowanie zakupu  
- oznaki churnu (np. brak aktywności, usunięcie konta)  
- oznaki retencji (np. powrót do aplikacji, użycie kluczowej funkcji)  
- użycie ważnych funkcji aplikacji (np. stworzenie projektu, wygenerowanie raportu itp.)

Dodaj logowanie tych zdarzeń do PostHog w odpowiednich miejscach kodu, używając odpowiednio, zgodnie z dokumentacją, funkcje logowania zdarzeń z nazwą zdarzenia w stylu \`User Registered\`, \`Feature Used\`, \`Subscription Cancelled\`, itp. oraz z odpowiednimi właściwościami (np. user_id, feature_name, plan_type). Nie zmieniaj logiki biznesowej, dodawaj tylko logikę eventów.

Upewnij się, że:
- \`posthog\` jest poprawnie zaimportowany i zainicjalizowany.
- dane wrażliwe (np. hasła) nie są logowane.
- każde zdarzenie zawiera kontekstowe informacje, np. userId, plan, typ użytej funkcji.`
            }
        />

        <TitleWithFullscreenBg breakBefore Icon={({className}: { className?: string }) => <Img src="/grafana.svg"
                                                                                               className={className}/>}>
            <span className="toc">Monitoring</span>: Grafana
            <center className="absolute w-full mt-10">
                <Img src="/grafana_dashboard.png" className="h-[350px] w-auto" screen/>
            </center>
            <div className="h-[100px]">&nbsp;</div>
        </TitleWithFullscreenBg>

        <Txt className="justify mt-[325px]">
            Grafana jest standardem de facto branży, jeżeli chodzi o monitoring. Wspiera ogromną ilość danych, logów i
            innych informacji. Może być nawet wykorzystana jako narzędzie do analityki biznesowej! Jednak w tym
            rozdziale skupimy się stricte na zastosowaniu tego narzędzia do monitoringu aplikacji. Co mam na myśli? Jest
            to stan aplikacji i serwera, na jakim jest uruchomiona. Dowiesz się dzięki temu, jaki jest ruch, obciążenie
            i <HL>jak wpływa to na wydajność aplikacji</HL>.
        </Txt>

        <center><AutoQr id="grafana" className="w-1/5" url="https://grafana.com/"/></center>

        <Txt className="justify">
            Efektywne zarządzanie danymi i ich wizualizacja są kluczowe dla podejmowania trafnych decyzji biznesowych.
            Grafana to zaawansowane narzędzie open source, które umożliwia tworzenie interaktywnych dashboardów,
            integrujących dane z różnych źródeł w jednym miejscu.
        </Txt>

        <Txt className="justify">
            Grafana oferuje funkcję alertowania, która informuje Cię o przekroczeniu określonych progów metryk.
            Powiadomienia mogą być wysyłane za pośrednictwem różnych kanałów, takich jak e-mail, Slack czy PagerDuty, co
            pozwala na szybką reakcję na niepożądane zdarzenia.
        </Txt>

        <Txt className="justify">
            Wiele organizacji na całym świecie wykorzystuje Grafanę do monitorowania i analizy danych. Na przykład,
            zespół inżynierów rakietowych z UCLA zastosował Grafanę jako <HL>narzędzie wizualizacyjne podczas testów i
            startów rakiet</HL>, co przyczyniło się do ich sukcesów w zawodach i ustanowienia rekordu świata. Teraz już
            widzisz, jak zaawansowane to narzędzie!
        </Txt>

        <h4>Korzyści z wdrożenia Grafany</h4>

        <NumberedList items={[
            {
                title: 'Redukcja ryzyka',
                description: 'Funkcje powiadomień pozwalają na wczesne wykrywanie i reagowanie na potencjalne problemy, minimalizując ryzyko przestojów czy awarii.'
            },
            {
                title: 'Zwiększona przejrzystość danych',
                description: 'Centralizacja informacji z różnych źródeł umożliwia lepsze zrozumienie procesów, które dzieją się w środku Twojej aplikacji i na serwerze.'
            },
            {
                title: 'Oszczędność kosztów',
                description: 'Jako narzędzie open source, Grafana eliminuje potrzebę inwestowania w drogie, komercyjne rozwiązania do wizualizacji danych.'
            }
        ]}/>


        <TitleWithFullscreenBg breakBefore Icon={({className}: { className?: string }) => <Img src="/sentry.png"
                                                                                               className={className}/>}>
            <span className="toc">Logowanie błędów</span>: Sentry
            <center className="absolute w-full mt-10">
                <Img src="/sentry_dashboard.png" className="h-[350px] w-auto" screen/>
            </center>
            <div className="h-[100px]">&nbsp;</div>
        </TitleWithFullscreenBg>

        <Txt className="justify mt-[325px]">
            Kiedy już masz analitykę zachowań użytkowników, możesz kiedyś zauważyć nagły odpływ użytkowników! Po
            dłuższym czasie i wielu straconych użytkownikach możesz się dowiedzieć, że jakaś popularna, nieużywana przez
            Ciebie kombinacja (np. użytkownicy Gmaila na najnowszej wersji iOS i przeglądarce Safari) miała ogromny
            błąd, który uniemożliwiał im korzystanie z aplikacji! <HL>Słabo, prawda?</HL>
        </Txt>

        <Txt className="justify">
            Nie przejmuj się jednak! Takie rzeczy się zdarzają (i to dosyć regularnie). Kluczem jest <HL>zostać
            poinformowanym jak najszybciej i jeszcze szybciej reagować.</HL> W idealnym scenariuszu nie informuje Cię
            wściekły użytkownik albo słupek z ilością zakupów. Robi to program, który loguje błędy i daje Ci znać, kiedy
            wystąpią.
        </Txt>

        <Txt className="justify">
            Bardzo możliwe, że jeżeli masz odpowiednio skonfigurowaną Grafanę, to <HL>nie potrzebujesz nic więcej do
            logowania błędów!</HL> Tak jak wcześniej pisałem - Grafana jest potężna i potrafi bardzo wiele, oprócz
            samego podstawowego monitoringu. Jeżeli jednak tak nie jest, to warto zastanowić się nad profesjonalnym
            narzędziem służącym do logowania i analizy błędów. Jednym z popularniejszych i moim osobistym wyborem
            jest <HL>Sentry.</HL>
        </Txt>

        <center><AutoQr id="sentry" className="w-1/5" url="https://sentry.io/"/></center>

        <Txt className="justify">
            Sentry to platforma do monitorowania błędów i wydajności aplikacji. Automatycznie wykrywa i informuje o
            krytycznych problemach, umożliwiając szybkie ich zlokalizowanie i rozwiązanie. Dzięki temu możesz śledzić
            każdy wolny proces aż do źródła problemu, takiego jak nieefektywne wywołanie API czy zapytanie do bazy
            danych.
        </Txt>

        <h4>Dlaczego warto używać Sentry?</h4>

        <NumberedList items={[
            {
                title: 'Automatyczne wykrywanie błędów',
                description: 'Sentry monitoruje Twoją aplikację w czasie rzeczywistym, natychmiast informując o pojawiających się problemach. Dzięki temu możesz szybko reagować i minimalizować negatywny wpływ na użytkowników.',
            },
            {
                title: 'Łatwa integracja',
                description: 'Dodanie Sentry do Twojej aplikacji jest proste i nie wymaga zaawansowanej wiedzy programistycznej. Wystarczy kilka linii kodu, aby rozpocząć monitorowanie.',
            },
            {
                title: 'Szczegółowe raporty',
                description: 'Gdy wystąpi błąd, Sentry dostarcza szczegółowych informacji, takich jak środowisko, urządzenie, system operacyjny, a nawet konkretny fragment kodu, który spowodował problem. To ułatwia zrozumienie i naprawę błędów.',
            },
            {
                title: 'Integracje z innymi narzędziami',
                description: 'Sentry współpracuje z popularnymi platformami, takimi jak Slack czy Jira, umożliwiając automatyczne powiadamianie zespołu o nowych problemach i śledzenie ich rozwiązania.',
            },
        ]}/>

        <Txt className="justify">
            Dzięki Sentry zyskujesz pewność, że Twoja aplikacja działa sprawnie, a użytkownicy są zadowoleni z jej
            działania. To narzędzie pozwala na szybkie wykrywanie i naprawianie błędów, co przekłada się na lepsze
            doświadczenia użytkowników i sukces Twojego projektu.
        </Txt>

        <PB/>

        <h4>Błędy w Sentry a naprawa błędów przez AI</h4>

        <Txt className="justify">
            Każdy błąd z Sentry możesz spróbować naprawić za pomocą asystenta AI. Oto procedura.
        </Txt>

        <NumberedList items={[
            {
                title: 'Wejdź w odpowiedni błąd, aby zobaczyć jego szczegóły.',
                description: 'Kliknij konkretny błąd w Sentry, aby zobaczyć jego szczegółowe informacje, takie jak stack trace, informacje o środowisku i inne dane diagnostyczne.',
            },
            {
                title: 'Znajdź przycisk "View JSON"',
                description: (<>
                    W szczegółach błędu poszukaj przycisku View JSON: <HL>{'{}'}</HL>.
                    <center><Img src="/sentry-view-json.png" className="w-1/2" screen/></center>
                </>),
            },
            {
                title: 'Skopiuj zawartość JSON',
                description: 'Kliknij przycisk "View JSON", aby wyświetlić dane błędu w formacie JSON, a następnie skopiuj całą zawartość JSON do schowka.',
            },
            {
                title: 'Wklej JSON do prompta AI',
                description: 'Wklej skopiowany JSON do poniższego prompta AI, aby uzyskać sugestie dotyczące naprawy błędu.',
            },
        ]}/>

        <PB/>

        <AiPrompt
            qr={{id: 'fix-sentry-error'}}
            prompt={
                `W mojej aplikacji posiadam błąd, którego log z Sentry zobaczysz tutaj:

\`\`\`
[tutaj wklej cały JSON z błędem]
\`\`\`

Znajdź przyczynę błędu i usuń ją tak, aby aplikacja działała prawidłowo w tych warunkach.`
            }
        />

        <PB/>

        <h2>Checklista monitoringu</h2>

        <CheckList
            qr={{id: 'monitoring'}}
            items={[
                {
                    title: 'Analityka biznesowa zintegrowana',
                    description: 'Mam zintegrowane narzędzie analityki ruchu i zachowań użytkowników, takie jak PostHog lub Google Analytics.',
                },
                {
                    title: 'Logowanie zdarzeń biznesowych',
                    description: 'Kod w programie jest dostosowany tak, aby logować i przesyłać do narzędzia analitycznego wszystkie kluczowe wskaźniki i zdarzenia biznesowe.',
                },
                {
                    title: 'Monitoring stanu aplikacji i infrastruktury',
                    description: 'Posiadam narzędzie do analizy logów i monitorowania aktywności i wydajności aplikacji i infrastruktury, takie jak Grafana.',
                },
                {
                    title: 'Logowanie błędów',
                    description: 'Aplikacja poprawnie przesyła błędy do odpowiedniego narzędzia monitoringu, takiego jak Sentry.',
                },
            ]}
        />

    </Chapter>
)

export default Content;
