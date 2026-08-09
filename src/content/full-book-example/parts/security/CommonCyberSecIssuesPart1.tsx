import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {Fig} from "@/book-elements/elements/Img/Fig.tsx";
import {ShieldCheck} from "lucide-react";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";
import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";
import {TitleWithFullscreenBg} from "@/book-elements/elements/TitleWithFullscreenBg/TitleWithFullscreenBg.tsx";

export const CommonCyberSecIssuesPart1 = () => (
    <>
        <PB/>
        <h2 className="toc">Najczęstsze zagrożenia i jak sobie z nimi radzić</h2>

        <Txt className="justify">
            Nie wszystkie ataki i problemy związane z bezpieczeństwem jesteś w stanie sprawdzić, wykorzystując do tego
            gotowe, proste narzędzia. Zagadnienia związane z bezpieczeństwem aplikacji to potężna wiedza. Na szczęście,
            odpowiednio promptując narzędzia AI, możesz znaleźć wiele innych, potencjalnych luk!
        </Txt>

        <Txt className="justify">
            Kilka kolejnych punktów z najczęstszymi rozwiązaniami będzie bardzo techniczne. Rozumiem, że możesz nie
            chcieć dowiedzieć się więcej. Z drugiej jednak strony bardzo mocno zachęcam Cię do próby
            zrozumienia i researchowania tych terminów. To naprawdę bardzo ważne.
        </Txt>

        <Txt className="justify">
            W każdym z następnych podrozdziałów znajdziesz gotowy prompt - wklej go do swojego asystenta AI, aby
            nakierować go na problemy i ich rozwiązanie.
        </Txt>

        <center>
            <Fig className="w-2/3" src="/owasp-top-10-security-risks-web-development.png">
                Najpopularniejsze zagrożenia według organizacji OWASP, zajmującej się cyberbezpieczeństwem aplikacji.
                Źródło: yeow.ong.
            </Fig>
        </center>

        <TitleWithFullscreenBg breakBefore Icon={ShieldCheck}>
            Zawsze sprawdzaj i czyść dane od użytkowników
        </TitleWithFullscreenBg>

        <Txt className="justify">
            Nigdy nie wiesz, kto jest po drugiej stronie monitora. Pewnie to użytkownik, ale może być też jakiś troll
            lub
            nawet złodziej, chcący wykraść dane! To, co ktoś wysyła do Ciebie - nawet imię, może być tzw. wektorem
            ataku.
            Zawsze sprawdzaj i oczyszczaj dane wprowadzane przez użytkowników.
        </Txt>

        <Sidenote>
            <HL>Wektor ataku</HL> oznacza nic innego jak potencjalne miejsce, jakie może wykorzystać ktoś o niecnych
            zamiarach, by dostać się do Twojej aplikacji i wykonać w niej niepożądane działanie.
        </Sidenote>

        <NumberedList items={[
            {
                title: 'Chroń się przed XSS (Cross-Site Scripting)',
                description: <>Ataki <HL>Cross-Site Scripting (XSS)</HL> polegają na wstrzykiwaniu złośliwego kodu do
                    stron internetowych, które oglądają Twoi użytkownicy. Wyobraź sobie, że ktoś w komentarzu na Twojej
                    stronie umieszcza kod, który kradnie hasła odwiedzających. <HL>Zawsze sprawdzaj i oczyszczaj dane
                        wprowadzane przez użytkowników.</HL></>,
            },
            {
                title: 'Zabezpiecz się przed SQL Injection',
                description: <>Ataki <HL>SQL Injection</HL> polegają na wstrzykiwaniu złośliwego kodu SQL do zapytań do
                    bazy danych. To tak, jakby ktoś próbował włamać się do Twojej bazy danych przez lukę w formularzu
                    logowania. <HL>Używaj bezpiecznych metod dostępu do bazy danych i nigdy nie ufaj danym od
                        użytkownika.</HL></>,
            },
        ]}/>

        <PB/>

        <Sidenote>
            <b>SQL Injection</b> to rodzaj ataku, w którym złośliwy kod SQL jest wstrzykiwany do zapytania do bazy
            danych. Może to prowadzić do nieautoryzowanego dostępu do danych, ich modyfikacji lub usunięcia.
        </Sidenote>

        <Sidenote>
            <b>XSS (Cross-Site Scripting)</b> to rodzaj ataku, w którym złośliwe skrypty są wstrzykiwane do stron
            internetowych oglądanych przez innych użytkowników. Może to prowadzić do kradzieży ciasteczek, przekierowań
            lub wyświetlania fałszywych treści.
        </Sidenote>

        <Txt className="justify">
            Zawsze escapuj dane lub, jeszcze lepiej, wykorzystuj bezpieczne wersje bibliotek. A oto obiecany gotowy
            prompt dla AI, który sprawdzi wektory ataku związane z danymi użytkowników.
        </Txt>

        <AiPrompt
            qr={{id: 'sec-sql-injection-xss'}}
            prompt={
                `Przeprowadź audyt bezpieczeństwa dostarczonego kodu, zidentyfikuj i napraw wszystkie wykryte luki bezpieczeństwa.

**Kroki do wykonania:**

1.  **Identyfikacja punktów wejścia/wyjścia danych użytkownika:**
    *   Dokładnie przeanalizuj cały kod źródłowy.
    *   Zidentyfikuj *wszystkie* miejsca, w których aplikacja odbiera jakiekolwiek dane od użytkownika. Uwzględnij formularze, parametry URL (query string, path parameters), nagłówki HTTP (np. \`User-Agent\`, \`Referer\`, niestandardowe nagłówki), ciasteczka (cookies), dane z WebSocketów, dane przesyłane w ciałach żądań (np. JSON, XML, \`multipart/form-data\`), dane z zewnętrznych API kontrolowanych przez użytkownika, itp.
    *   Zidentyfikuj *wszystkie* miejsca, w których dane pochodzące (bezpośrednio lub pośrednio) od użytkownika są wyświetlane, zapisywane w logach, używane w odpowiedziach serwera (np. w HTML, JSON, XML), przekazywane do innych systemów lub używane do podejmowania decyzji w aplikacji.
    *   Stwórz listę tych miejsc, podając dokładną lokalizację (plik, numer linii, funkcja/metoda). Zwróć uwagę nawet na pozornie nieistotne lub rzadko używane punkty.

2.  **Analiza sposobu obsługi danych:**
    *   Dla każdego punktu zidentyfikowanego w kroku 1, szczegółowo zbadaj, jak dane są przetwarzane *przed* ich użyciem lub wyświetleniem.
    *   Sprawdź, czy i jak realizowana jest:
        *   **Walidacja:** Czy sprawdzany jest typ danych, format, długość, zakres wartości? Czy używane są listy dozwolonych wartości (allow-listing)?
        *   **Sanityzacja:** Czy usuwane lub neutralizowane są potencjalnie niebezpieczne znaki lub sekwencje?
        *   **Kodowanie wyjściowe (Output Encoding):** Czy dane są odpowiednio kodowane w zależności od kontekstu, w którym są używane (np. kodowanie encji HTML dla danych wstawianych do HTML, kodowanie URL dla parametrów w linkach, odpowiednie escapowanie dla danych wstawianych do JavaScript lub JSON)?
    *   Zanotuj wszelkie braki lub błędy w tych mechanizmach.

3.  **Wykrywanie SQL Injection (SQLi) i Cross-Site Scripting (XSS):**
    *   **SQL Injection:** Przeszukaj kod pod kątem miejsc, gdzie dane pochodzące od użytkownika są używane do budowania zapytań SQL. Skoncentruj się na wykrywaniu przypadków, gdzie dane są bezpośrednio włączane (konkatenowane) do ciągu zapytania SQL. Zweryfikuj, czy stosowane są wyłącznie bezpieczne metody, takie jak zapytania parametryzowane (prepared statements) lub mechanizmy ORM, które poprawnie obsługują parametryzację i escapowanie.
    *   **Cross-Site Scripting (XSS):** Przeszukaj kod pod kątem miejsc, gdzie dane pochodzące od użytkownika są wstawiane do generowanych odpowiedzi (głównie HTML, ale także np. odpowiedzi JSON, które mogą być interpretowane przez skrypty po stronie klienta). Sprawdź, czy dane są zawsze odpowiednio kodowane (np. za pomocą funkcji kodujących encje HTML) przed ich wstawieniem do odpowiedzi. Zidentyfikuj miejsca, gdzie brakuje kodowania lub jest ono nieadekwatne do kontekstu (np. wstawianie danych do atrybutów \`href\`, \`src\` lub bezpośrednio do bloków \`<script>\`).

4.  **Naprawa zidentyfikowanych luk:**
    *   Dla każdej wykrytej luki bezpieczeństwa (SQLi, XSS, brak walidacji, nieprawidłowa sanityzacja/kodowanie itp.):
        *   Zaproponuj konkretną, bezpieczną implementację poprawki.
        *   Jeśli to możliwe, zmodyfikuj kod, wprowadzając niezbędne zmiany (np. zastąpienie konkatenacji SQL użyciem zapytań parametryzowanych, dodanie odpowiedniego kodowania HTML dla danych wyjściowych, implementacja walidacji po stronie serwera).

5.  **Raportowanie wymaganych działań użytkownika:**
    *   Jeżeli naprawa danej luki wymaga działań, których nie możesz wykonać automatycznie (np. aktualizacja zależności, zmiana konfiguracji serwera/bazy danych, konieczność ręcznej weryfikacji logiki biznesowej):
        *   Stwórz osobną listę takich zadań.
        *   Dla każdego zadania jasno opisz problem, którego dotyczy.
        *   Podaj precyzyjne instrukcje krok po kroku, co użytkownik musi zrobić (np. "Zaktualizuj bibliotekę \`libXYZ\` do wersji \`1.2.3\` lub nowszej za pomocą menedżera pakietów: \`pip install --upgrade libXYZ\`", "W pliku konfiguracyjnym \`config.yaml\` w sekcji \`database\` ustaw parametr \`use_ssl\` na \`true\`", "Ręcznie zweryfikuj logikę funkcji \`processPayment\` w pliku \`billing.py\` pod kątem możliwych obejść autoryzacji").
        *   Wyjaśnij, dlaczego dana czynność jest konieczna z punktu widzenia bezpieczeństwa.

**Format odpowiedzi:** Przedstaw wyniki w sposób uporządkowany. Najpierw zaprezentuj listę zidentyfikowanych luk wraz z proponowanymi poprawkami (w formie fragmentów kodu przed/po lub zmodyfikowanego kodu). Następnie przedstaw listę zadań wymagających interwencji użytkownika.
`
            }
        />

        <TitleWithFullscreenBg breakBefore Icon={ShieldCheck}>
            Stosuj odpowiednie hashe oraz silne uwierzytelnienie
        </TitleWithFullscreenBg>

        <Txt className="justify">
            Oto kilka najważniejszych podpowiedzi:
        </Txt>

        <NumberedList items={[
            {
                title: 'Uprość logowanie dzięki SSO (Single Sign-On)',
                description: <> <HL>Single Sign-On (SSO)</HL> pozwala użytkownikom logować się do wielu aplikacji za
                    pomocą jednego zestawu danych uwierzytelniających. To tak, jakbyś miał jeden klucz do wszystkich
                    drzwi w swoim domu. <HL>Dzięki temu użytkownicy nie muszą pamiętać wielu haseł, a Ty zwiększasz
                        bezpieczeństwo, kontrolując dostęp w jednym miejscu.</HL></>,
            },
            {
                title: 'Wykorzystaj OAuth do bezpiecznej autoryzacji',
                description: <> <HL>OAuth</HL> to protokół autoryzacji, który umożliwia jednej aplikacji dostęp do
                    zasobów innej aplikacji w imieniu użytkownika, bez konieczności udostępniania hasła. To tak, jakbyś
                    dawał kelnerowi klucz do swojego samochodu, żeby zaparkował, ale nie dawał mu dowodu
                    rejestracyjnego. <HL>Dzięki temu użytkownicy mogą korzystać z różnych aplikacji bez obawy o
                        bezpieczeństwo swoich danych.</HL></>,
            },
        ]}/>

        <Txt className="justify">
            Należy używać jak najsilniejszych hashy i nie trzymać haseł w plaintekście (czyli po prostu w czystym
            tekście). Oto
            kilka bezpieczniejszych algorytmów do przetrzymywania hasła:
        </Txt>

        <PB/>

        <NumberedList items={[
            {
                title: 'sha512',
                description: <> <HL>SHA512</HL> to jak bardzo silny sejf na Twoje hasło. Zamiast przechowywać hasło w
                    postaci zwykłego tekstu (który każdy mógłby przeczytać), SHA512 zamienia je w ciąg niezrozumiałych
                    znaków. Nawet jeśli ktoś ukradnie ten ciąg znaków, nie będzie mógł z niego odtworzyć Twojego
                    hasła.</>,
            },
            {
                title: 'Bcrypt',
                description: <> <HL>Bcrypt</HL> to funkcja, która robi to samo co SHA512, ale jeszcze lepiej. Dodaje
                    dodatkowe zabezpieczenia, które sprawiają, że złamanie hasła jest jeszcze trudniejsze. Można
                    powiedzieć, że to sejf z podwójnym dnem i zamkiem szyfrowym.</>,
            },
        ]}/>

        <Txt className="justify">
            Pamiętaj o soli! Sól to dodatkowy, losowy ciąg znaków, który dodaje się do hasła przed jego "zaszyfrowaniem"
            (haszowaniem). To tak, jakbyś zmieniał kolejność liter w swoim haśle przed włożeniem go do sejfu. Dzięki
            temu nawet jeśli dwie osoby mają takie samo hasło, ich "zaszyfrowane" wersje będą zupełnie różne.
        </Txt>

        <AiPrompt
            qr={{id: 'sec-sso-oauth-hash'}}
            prompt={
                `Wzmocnij bezpieczeństwo aplikacji poprzez implementację nowoczesnych standardów uwierzytelniania, autoryzacji i przechowywania haseł.

**Kontekst:** Aplikacja powinna wykorzystywać najlepsze praktyki w zakresie bezpieczeństwa, takie jak Single Sign-On (o ile możliwe) lub OAuth (o ile możliwe) oraz silne, solone haszowanie haseł, aby chronić dane użytkowników i uprościć zarządzanie dostępem.

**Zadania dla AI:**

1.  **Analiza i Wdrożenie Uwierzytelniania/Autoryzacji:**
    *   Przeanalizuj obecny system logowania i zarządzania sesją.
    *   Zaproponuj i (jeśli to możliwe) zaimplementuj integrację z dostawcą SSO (np. przez OpenID Connect lub SAML), jeśli pasuje to do kontekstu aplikacji.
    *   Jeśli aplikacja korzysta z zewnętrznych API lub sama udostępnia API, zweryfikuj lub zaimplementuj przepływy OAuth 2.0 dla bezpiecznej autoryzacji.

2.  **Bezpieczne Przechowywanie Haseł:**
    *   Zlokalizuj w kodzie logikę odpowiedzialną za przechowywanie i weryfikację haseł użytkowników.
    *   Jeśli hasła są przechowywane w sposób niebezpieczny (np. czysty tekst, słabe funkcje skrótu jak MD5, SHA1, czy nawet SHA512 bez odpowiedniego spowolnienia), zastąp obecny mechanizm silnym algorytmem haszującym, takim jak **Bcrypt** lub **Argon2**.
    *   Upewnij się, że dla każdego hasła generowana jest unikalna sól (salt) i przechowywana.
    *   Dostarcz przykładowy kod (wraz z komentarzami) pokazujący, jak haszować nowe hasła i weryfikować istniejące przy użyciu wybranego algorytmu i soli.

3.  **Raportowanie i Zależności:**
    *   Podsumuj wprowadzone zmiany lub rekomendacje.
    *   Wylistuj wszelkie nowe biblioteki lub zależności, które są wymagane do implementacji proponowanych rozwiązań (np. \`bcrypt\` dla Node.js, \`PyNaCl\` dla Argon2 w Pythonie itp.).
`
            }
        />

        <TitleWithFullscreenBg breakBefore Icon={ShieldCheck}>
            Uważaj, jak wiele pokazują błędy
        </TitleWithFullscreenBg>

        <Txt className="justify">
            Często, szczególnie kiedyś - w czasach PHP, błędy potrafiły pokazać hasła do baz danych. Pamiętaj, że dla
            użytkownika informacja przy krytycznym błędzie, że przepraszamy, jest wystarczająca. <HL>Każda inna,
            szczegółowa informacja dotycząca błędu powinna trafić wyłącznie do logów / Ciebie.</HL>
        </Txt>

        <Txt className="justify">
            Domyślne lub zbyt szczegółowe komunikaty o błędach mogą ujawniać wewnętrzne działanie aplikacji, wersje
            oprogramowania, ścieżki plików, fragmenty zapytań SQL lub inne wrażliwe dane, które mogą zostać wykorzystane
            przez atakujących.
        </Txt>
    </>
)