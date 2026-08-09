import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {Tips} from "@/book-elements/elements/Tips/Tips.tsx";
import {Tweet} from "@/book-elements/elements/Tweet/Tweet.tsx";
import {Fig} from "@/book-elements/elements/Img/Fig.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";
import {unavatarUrl} from "@/utils/unavatar-url.ts";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {CheckList} from "@/book-elements/elements/CheckList/CheckList.tsx";
import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import {PhpDeployPart} from "./parts/deployment/PhpDeployPart.tsx";
import {StaticDeployPart} from "./parts/deployment/StaticDeployPart";
import {DockerPart} from "./parts/deployment/DockerPart";
import {PaasDeployPart} from "./parts/deployment/PaasDeployPart";

const Content = () => (
    <Chapter
        intro={{
            title: 'Publikacja aplikacji',
            subtitle: 'Teraz jesteś już gotowy do pokazania swojego dzieła światu!'
        }}
        bookmark={{
            title: 'Publikacja aplikacji',
        }}
        colorSchema={{
            accent: '#ad5189',
            textOnAccent: 'white',
            lightBg: '#ffe9ed',
        }}
    >
        <h2>Publikacja aplikacji</h2>

        <Txt className="justify">
            Twój kod jest już bezpieczny i dobrej jakości. Jesteś więc gotowy, aby pokazać swoje dzieło światu! Jak to
            się robi? To właśnie kryje się pod słowem "deployment" - oznacza ono wrzucenie swojej aplikacji tak, aby
            inne osoby mogły mieć do niej dostęp.
        </Txt>

        <Txt className="justify">
            Wdrożenie aplikacji do środowiska produkcyjnego (np. w internecie) jest złożonym zadaniem. Proces ten zależy
            od wielu czynników, takich jak użyte technologie, architektura aplikacji i sposób komunikacji między
            komponentami. Ta różnorodność wpływa na dostępne opcje wdrożenia, co komplikuje wybór odpowiedniej metody. W
            tej książce zaprezentujemy rozwiązania dla kilku kluczowych typów aplikacji, które powinny zaspokoić około
            90% typowych potrzeb.
        </Txt>

        <Tips
            title="Od czego zależy sposób wdrożenia?"
            tips={[
                'Użyte technologie i biblioteki/paczki.',
                'Architektura aplikacji (obecność frontendu, backendu, aplikacji mobilnych).',
                'Sposób komunikacji między komponentami aplikacji.',
            ]}
        />

        <Txt className="justify">
            Na początku przedstawimy tabelę porównującą metody wdrażania dla różnych typów aplikacji.
        </Txt>

        <Table
            columns={[
                {
                    header: 'Aplikacja lub technika',
                    accessor: 'application',
                },
                {
                    header: 'Metoda',
                    accessor: 'method',
                },
                {
                    header: 'Koszty / Wymagania',
                    accessor: 'costRequirements',
                },
            ]}
            data={[
                {
                    application: 'Aplikacje PHP',
                    method: 'FTP, wystarczają proste i bardzo tanie hostingi',
                    costRequirements: 'Bardzo niski',
                },
                {
                    application: 'Aplikacje Mobilne',
                    method: 'Bardziej skomplikowane. Należy wykorzystać sklepy (Google Play Store, Apple App Store)',
                    costRequirements: 'Generowanie kluczy, opłaty (coroczne w przypadku Apple), podział przychodów (15-30%)',
                },
                {
                    application: 'Serwery Dedykowane / VPS',
                    method: 'Zależne od technologii i języka programowania. Możesz tu uruchomić każdy rodzaj aplikacji',
                    costRequirements: 'Wiedza techniczna i umiejętność zarządzania serwerem. Bardzo mocno zależące od każdego czynnika, w tym technologii i języka programowania',
                },
                {
                    application: 'Docker',
                    method: 'Konteneryzacja aplikacji - bardzo uniwersalna metoda, która mocno ogranicza błędy i problemy podczas wrzucania aplikacji',
                    costRequirements: 'Przygotowanie obrazu Dockera (może być trudne na początku)'
                },
                {
                    application: 'Strony Statyczne / Frontend Aplikacji (w tym PWA)',
                    method: 'Platformy dedykowane (np. Netlify, Vercel, GitHub Pages)',
                    costRequirements: 'Stosunkowo łatwe do wdrożenia'
                },
                {
                    application: 'Zautomatyzowane platformy (PaaS)',
                    method: 'Dedykowane, proste narzędzia, zazwyczaj kierowane do bardzo konkretnych technologii',
                    costRequirements: 'Stosunkowo łatwe do wdrożenia'
                }
            ]}
        />

        <PB/>

        <Tips
            title="Co może pójść nie tak?"
            tips={[
                'Możesz niepotrzebnie skorzystać z opcji, która jest świetna dla osób, które dobrze radzą sobie z deploymentem. Dużo polecanych rozwiązań jest świetnych dla DevOpsów czy SysOpsów, ale trudna nawet dla programistów.',
                'Wybierając proste rozwiązania, może pojawić się problem ze skalowaniem Twojej aplikacji lub z jej wydajnością. Pojawia się więcej użytkowników, a aplikacja po prostu zamula i frustruje klientów.',
                'Bardzo kuszące może być zatem wykorzystanie narzędzi z opcją autoskalowania. Jednak tutaj również można popełnić błąd. Bardzo łatwo wpaść w pułapkę nie tylko automatycznego skalowania, ale również automatycznego pobierania pieniędzy z Twojej karty płatniczej! Budzisz się rano i masz wyzerowane konto.',
            ]}
        />

        <div className="w-3/4 mx-auto">
            <Tweet authorName="Levi McCormick" authorHandle="@levi_mccormick" date="April, 2022"
                   authorAvatar={unavatarUrl('x', 'levi_mccormick')}>
                Another day, another person on the free tier of AWS with an unexpected multi-thousand dollar bill. While
                the
                onus is surely on the user, how many times do we need this refrain until AWS does something?
            </Tweet>
        </div>

        <PB/>

        <Txt className="justify">
            Tak naprawdę nie istnieje jedna, uniwersalna metoda pozwalająca Ci <HL>szybko, bezpiecznie i bez zbędnych
            kosztów</HL> uruchomić swoją aplikację. Jest to bardzo trudne, a każdy dostawca może mieć swoje własne
            sposoby przeliczania cen. Spójrz na poniższy przykład.
        </Txt>

        <center>
            <Fig src="/cloud-cost.png" className="w-2/3">
                Źródło: holori.com.
            </Fig>
        </center>

        <Txt className="justify">
            Egress to koszt wysłania czegokolwiek poza serwer. Mowa nie tylko o tekście, ale też o obrazach czy wideo,
            które mogą być bardzo duże. Jako "wysłanie czegokolwiek poza serwer" często liczone jest też po prostu
            wysłanie do użytkownika tego, co chce zobaczyć.
        </Txt>

        <Sidenote>
            Swoją drogą, właśnie dlatego tak bardzo ważne jest zmniejszanie i optymalizowanie treści, którą dostajesz od
            użytkownika. Korzystając z chmury, różnica między zdjęciem otrzymanym z iPhone, a rozdzielczością
            wyświetlania może być ogromna.
        </Sidenote>

        <PB/>

        <h3 className="toc">Przygotowanie do publikacji</h3>

        <Txt className="justify">
            Pierwszą rzeczą, którą trzeba zrobić, to zadać zadanie AI, tak, aby zrozumiała <HL>że aplikacja nie jest
            jedynie zabawką, a ma być dostępna produkcyjnie.</HL>
        </Txt>

        <Sidenote>
            <HL>Produkcją</HL> często określamy w IT docelowe środowisko (np. serwer), które będzie używane przez Twoich
            użytkowników i jest widoczne na świat. Jest to przeciwieństwo tzw. środowiska lokalnego, które jest
            zazwyczaj Twoim komputerem. To bezpieczne miejsce, gdzie nikt nie próbuje się włamać, a konfiguracja jest
            często uproszczona.
        </Sidenote>

        <Txt className="justify">
            Wykorzystaj poniższy prompt, aby dać do zrozumienia AI, że ma przygotować Twoją aplikację w odpowiedni
            sposób na wdrożenie produkcyjne. Następnie przejdź do kolejnego kroku - checklisty, dzięki której masz
            pewność, że o niczym nie zapomniałeś.
        </Txt>

        <AiPrompt
            qr={{id: 'prepare-production'}}
            prompt={
                `Wciel się w rolę doświadczonego inżyniera DevOps / Senior Software Engineera specjalizującego się w przygotowywaniu aplikacji do wdrożeń produkcyjnych.

Otrzymujesz kod źródłowy aplikacji napisanej w [**Tutaj wstaw język/framework, np. Python/Django, Node.js/Express, Java/Spring Boot**]. Celem jest przeanalizowanie tej aplikacji i wykoannie konkretnych zmian, które uczynią ją gotową do wdrożenia produkcyjnego przy użyciu standardowych praktyk i narzędzi dla tego stosu technologicznego. Aplikacja musi być łatwa do zarządzania, skalowalna i bezpieczna w środowisku produkcyjnym.

**Zadanie:** Przeanalizuj kod aplikacji i jej strukturę pod kątem gotowości produkcyjnej. Zidentyfikuj wszystkie obszary wymagające modyfikacji i wdróż rekomendacje zmian. Skup się w szczególności na następujących aspektach:

1.  **Zarządzanie Konfiguracją:**
    *   **Zmienne Środowiskowe:** Sprawdź, czy wszystkie wrażliwe dane (klucze API, hasła do baz danych, sekrety JWT), adresy URL usług zewnętrznych, nazwy domen, porty i inne parametry konfiguracyjne są zarządzane za pomocą zmiennych środowiskowych (lub równoważnego, bezpiecznego mechanizmu zarządzania konfiguracją, np. secrets manager), a **nie** są zahardkodowane w kodzie.

2.  **Obsługa Wielu Środowisk:**
    *   **Elastyczność:** Czy aplikacja jest zaprojektowana tak, aby mogła bezproblemowo działać w różnych środowiskach (np. development, staging, production) z różnymi konfiguracjami (np. inne bazy danych, inne domeny, inne poziomy logowania)?
    *   **Mechanizmy:** Jakie mechanizmy (np. ładowanie różnych plików konfiguracyjnych w zależności od zmiennej \`NODE_ENV\`, \`SPRING_PROFILES_ACTIVE\` itp.) są lub powinny być użyte?

3.  **Konfiguracja Domen i SSL/TLS:**
    *   **Domeny:** Czy konfiguracja aplikacji (np. generowanie linków, ustawienia CORS) pozwala na łatwe ustawienie docelowej domeny produkcyjnej poprzez konfigurację (zmienne środowiskowe)?
    *   **SSL/TLS:** Czy aplikacja jest gotowa do działania za reverse proxy (np. Nginx, Traefik), które będzie obsługiwać terminację SSL? Czy poprawnie obsługuje nagłówki \`X-Forwarded-Proto\` lub podobne, jeśli jest to wymagane do generowania linków HTTPS? Czy są jakieś elementy (np. ciasteczka \`secure\`), które wymagają specjalnej konfiguracji w kontekście SSL?

4.  **Budowanie i Pakowanie:**
    *   **Standardowe Metody:** Czy aplikację można zbudować i spakować przy użyciu standardowych narzędzi dla danego języka/frameworka (np. \`npm build\`, \`mvn package\`, \`pip install -r requirements.txt\`)?
    *   **Zależności:** Czy zarządzanie zależnościami (np. \`package-lock.json\`, \`pom.xml\`, \`requirements.txt\`) jest poprawne i zapewnia powtarzalne buildy?

5.  **Logowanie:**
    *   **Format i Poziom:** Czy logowanie jest zaimplementowane? Czy logi są wysyłane na standardowe wyjście (stdout/stderr), co jest preferowane w środowiskach kontenerowych? Czy poziom logowania jest konfigurowalny (np. przez zmienną środowiskową)? Czy format logów jest ustrukturyzowany (np. JSON)?

6.  **Obsługa Błędów:**
    *   **Stabilność:** Czy aplikacja poprawnie obsługuje błędy i wyjątki, aby zapobiec awariom? Czy zwraca odpowiednie kody statusu HTTP?
    *   **Informacje:** Czy w środowisku produkcyjnym nie wyciekają wrażliwe informacje o błędach (np. stack trace)?
7.  **Health Checks:**

    *   **Endpointy:** Czy aplikacja udostępnia endpointy health check (\`/health\`, \`/ready\`) dla systemów monitorowania i orkiestracji?

**Oczekiwany Format Odpowiedzi:**

*   Lista zidentyfikowanych problemów i brakujących elementów.
*   Wdrożenie w kodzie konkretnych zmian.
*   Instalacja narzędzi lub bibliotek, które mogą pomóc w procesie przygotowania do produkcji.
`
            }
        />

        <PB/>

        <h3>Checklista publikacji - czy jesteś gotów?</h3>

        <Txt className="justify">
            Zanim wrzucisz swoją aplikację do internetu, upewnij się, że jest na to gotowa! Oto szybka checklista, co
            należy zrobić:
        </Txt>

        <CheckList
            qr={{id: 'deployment'}}
            items={[
                {
                    title: 'Aplikacja jest przygotowana na uruchomienie produkcyjne',
                    description: 'Aplikacja ma tryb produkcyjny, jest gotowa na obsługę innych domen i SSL, osobne konfiguracje w zmiennych środowiskowych. Nad checklistą znajdziesz prompt, który to realizuje.',
                },
                {
                    title: 'Kod jest zabezpieczony',
                    description: 'Zob. rozdział o bezpieczeństwie.',
                },
                {
                    title: 'Wszystkie klucze i hasła są w zmiennych środowiskowych',
                    description: 'Choć jest to część bezpieczeństwa, jest to też ułatwienie uruchomienia aplikacji w wielu sytuacjach. Zob. rozdział o bezpieczeństwie.',
                },
                {
                    title: 'Kod jest wysokiej jakości',
                    description: 'Zob. rozdział o jakości.',
                },
                {
                    title: 'Kod znajduje się na GitHubie',
                    description: 'To dużo ułatwia w 90% przypadków. Zob. rozdział o wersjonowaniu kodu.',
                },
                {
                    title: 'Aplikacja jest monitorowana',
                    description: 'Możesz dołączyć monitoring po pierwszym wrzuceniu aplikacji, ale zrób to szybko. Zob. rozdział o monitoringu.',
                },
            ]}
        />

        <PhpDeployPart/>
        <StaticDeployPart/>
        <DockerPart/>
        <PaasDeployPart/>

    </Chapter>
)

export default Content;