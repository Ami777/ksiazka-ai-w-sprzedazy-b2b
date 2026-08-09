import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";
import {ShieldCheck} from "lucide-react";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {Fig} from "@/book-elements/elements/Img/Fig.tsx";
import {FullscreenColor} from "@/book-elements/layout/FullscreenColor/FullscreenColor.tsx";
import {Tweet} from "@/book-elements/elements/Tweet/Tweet.tsx";
import {unavatarUrl} from "@/utils/unavatar-url.ts";
import {Img} from "@/book-elements/elements/Img/Img.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";
import {TitleWithFullscreenBg} from "@/book-elements/elements/TitleWithFullscreenBg/TitleWithFullscreenBg.tsx";

export const CommonCyberSecIssuesPart2 = () => (
    <>
        <AiPrompt
            qr={{id: 'error-reporting'}}
            prompt={
                `Zabezpiecz aplikację poprzez wdrożenie bezpiecznych praktyk obsługi błędów, zapobiegając wyciekowi wrażliwych informacji do użytkownika końcowego.

**Kontekst:** Domyślne lub zbyt szczegółowe komunikaty o błędach mogą ujawniać wewnętrzne działanie aplikacji, wersje oprogramowania, ścieżki plików, fragmenty zapytań SQL lub inne wrażliwe dane, które mogą zostać wykorzystane przez atakujących. Kluczowe jest, aby użytkownik otrzymywał jedynie ogólne powiadomienia o problemach, podczas gdy pełne informacje diagnostyczne były dostępne wyłącznie dla zespołu deweloperskiego/administratorów.

**Zadania dla AI:**

1.  **Identyfikacja Punktów Obsługi Błędów:**
    *   Przeskanuj kod źródłowy w poszukiwaniu wszystkich mechanizmów przechwytywania i obsługi błędów/wyjątków (np. bloki \`try...catch\`, globalne procedury obsługi błędów, middleware w frameworkach webowych).
2.  **Analiza Komunikatów dla Użytkownika:**
    *   Sprawdź, jakie informacje są faktycznie zwracane lub wyświetlane użytkownikowi końcowemu w przypadku wystąpienia błędu (np. w odpowiedziach HTTP, na stronach błędów).
    *   Zidentyfikuj wszelkie przypadki, w których do użytkownika mogą trafiać:
        *   Surowe komunikaty błędów z systemu lub bibliotek.
        *   Ślady stosu (stack traces).
        *   Szczegóły błędów bazy danych.
        *   Wewnętrzne ścieżki plików lub serwera.
        *   Fragmenty kodu lub konfiguracji.
3.  **Implementacja Bezpiecznego Raportowania Błędów:**
    *   Zmodyfikuj zidentyfikowane błędne procedury obsługi błędów.
    *   Upewnij się, że w środowisku produkcyjnym (lub domyślnie) użytkownikom prezentowane są wyłącznie **ogólne, przyjazne komunikaty**, np. "Wystąpił nieoczekiwany błąd. Prosimy spróbować ponownie później." lub "Przepraszamy, coś poszło nie tak po naszej stronie.".
    *   Wprowadź lub ulepsz mechanizmy **logowania**, aby **pełne szczegóły błędu** (typ błędu, komunikat, ślad stosu, ewentualnie kontekst żądania) były zapisywane w bezpiecznym miejscu dostępnym tylko dla uprawnionego personelu (np. plik logów, system monitoringu błędów jak Sentry, centralny system logowania).
4.  **Konfiguracja Środowiskowa (Rekomendacja):**
    *   Jeśli to możliwe, zasugeruj mechanizm (np. oparty na zmiennych środowiskowych) pozwalający na wyświetlanie szczegółowych błędów tylko w środowisku deweloperskim/testowym, przy jednoczesnym wymuszeniu generycznych komunikatów w środowisku produkcyjnym.

**Format odpowiedzi:** Przedstaw analizę i wykonane modyfikacje w przejrzysty sposób. Wymień ewentualne potrzebne zmiany konfiguracyjne lub nowe zależności związane z logowaniem.
`
            }
        />

        <TitleWithFullscreenBg breakBefore Icon={ShieldCheck}>
            Nie dopuszczaj do <span className="no-auto-nbsp">wycieków danych nadmiarowych</span>
        </TitleWithFullscreenBg>

        <Txt className="justify">
            Pamiętaj, że aplikacja (zazwyczaj backend) odpowiada za to, ile danych odsyła - powinny być filtrowane i
            wyświetlane tylko
            niezbędne, w niezbędnej ilości. Nawet Facebook miał kiedyś opcję pobrania wielu danych o użytkowniku bez
            większej weryfikacji.
        </Txt>

        <Txt className="justify">
            Wyobraź sobie, że Twoja aplikacja ma profil użytkownika. Pokazuj tylko imię i nazwisko, a nie adres
            zamieszkania i numer telefonu. Albo, że masz sklep internetowy - pokazuj tylko ostatnie cyfry karty
            kredytowej, a nie cały numer. To są właśnie przykłady unikania wycieków danych.
        </Txt>

        <AiPrompt
            qr={{id: 'sec-data-leak'}}
            prompt={
                `Zmodyfikuj kod aplikacji, aby zapobiec zwracaniu nadmiarowych lub wrażliwych danych do klienta (np. w odpowiedziach API, renderowanych widokach).

**Kontekst:** Aplikacje często operują na bogatych modelach danych wewnętrznie, ale klient (np. przeglądarka, aplikacja mobilna) zazwyczaj potrzebuje tylko podzbioru tych informacji. Zwracanie większej ilości danych niż jest to konieczne, zwłaszcza danych wrażliwych (np. PII, dane uwierzytelniające, wewnętrzne identyfikatory), stwarza niepotrzebne ryzyko bezpieczeństwa i może naruszać zasady prywatności. Twoim zadaniem jest zapewnienie, że aplikacja stosuje zasadę minimalizacji danych (data minimization) w swoich odpowiedziach.

**Zadania dla Ciebie (AI):**

1.  **Zidentyfikuj Punkty Wyjścia Danych:**
    *   Przeanalizuj kod źródłowy, aby zlokalizować wszystkie miejsca, w których dane są przygotowywane i wysyłane do klienta. Skup się na:
        *   Kontrolerach API zwracających dane (np. w formatach JSON, XML).
        *   Logice renderowania widoków/szablonów, która przekazuje dane do frontendu.
        *   Wysyłaniu danych przez WebSockety, GraphQL lub inne kanały komunikacji.
2.  **Przeanalizuj Zwracane Struktury Danych:**
    *   Dla każdego zidentyfikowanego punktu wyjścia, dokładnie zbadaj strukturę i zawartość zwracanych danych.
    *   Określ, które pola są faktycznie niezbędne dla funkcjonalności klienta, a które są nadmiarowe lub potencjalnie wrażliwe.
3.  **Wykryj i Usuń Nadmiarowe/Wrażliwe Dane:**
    *   Wyszukaj i zidentyfikuj przypadki, w których zwracane są:
        *   Pola zawierające dane osobowe (PII), które nie są wymagane w danym kontekście (np. adres, numer telefonu, PESEL, pełna data urodzenia).
        *   Dane uwierzytelniające (np. hashe haseł, tokeny API innych systemów).
        *   Pełne numery kart płatniczych lub inne dane finansowe (zamiast np. tylko ostatnich 4 cyfr lub typu karty).
        *   Wewnętrzne identyfikatory bazy danych lub systemu, jeśli nie są one publicznie potrzebne.
        *   Całe obiekty lub modele danych, gdy potrzebny jest tylko niewielki ich podzbiór.
        *   Dane konfiguracyjne lub środowiskowe.
4.  **Zmodyfikuj Kod w Celu Filtrowania Danych:**
    *   Bezpośrednio zmodyfikuj kod, aby zapewnić zwracanie tylko niezbędnych danych. Zastosuj odpowiednie techniki, takie jak:
        *   Implementacja lub wykorzystanie Data Transfer Objects (DTOs), View Models lub Serializerów, które jawnie definiują strukturę odpowiedzi.
        *   Selektywne wybieranie pól z bazy danych (np. \`SELECT name, email FROM users\` zamiast \`SELECT *\`).
        *   Filtrowanie lub mapowanie obiektów/słowników przed ich serializacją, usuwając niepotrzebne klucze.
        *   Maskowanie wrażliwych danych (np. \`card_number: "**** **** **** 1234"\`).

**Format odpowiedzi:** Przedstaw podsumowanie wykrytych problemów i dokonanych zmian. Zaprezentuj kluczowe fragmenty zmodyfikowanego kodu, aby zilustrować zastosowane poprawki.
`
            }
        />

        <TitleWithFullscreenBg breakBefore Icon={ShieldCheck}>
            Włącz profesjonalne logowanie i monitoring
        </TitleWithFullscreenBg>

        <Txt className="justify">
            Profesjonalne logowanie i monitoring to jak system alarmowy w Twojej aplikacji. Pozwala na bieżąco śledzić,
            co się dzieje w systemie, wykrywać podejrzane aktywności i reagować na nie, zanim spowodują poważne szkody.
            Dzięki logowaniu możesz przeanalizować, co się stało w przypadku włamania i jak do niego doszło. Monitoring
            pozwala zauważyć, że ktoś próbuje się włamać do Twojej aplikacji, zanim mu się to uda.
        </Txt>

        <Txt className="justify">
            Powiemy o tym w dalszej części książki.
        </Txt>

        <center>
            <Fig src="/grafana-security.png" className="w-full" screen>
                Skaner dziur zabezpieczeń w popularnym narzędziu do monitoringu - Grafana. Źródło: grafana.com.
            </Fig>
        </center>

        <FullscreenColor color="#0000ff">
            <h4 className="bold uppercase text-5xl text-white mb-5">Ukrywaj dane poufne, jak klucze</h4>

            <div className="w-1/2 my-0 mx-auto">
                <Tweet
                    authorName="Carbon"
                    authorHandle="@CogniCarbon"
                    date="19 Mar 2025"
                    authorAvatar={unavatarUrl('x', 'CogniCarbon')}
                >
                    I got my OpenAI API key tattooed so I don't forget it!
                    <Img className="w-full" src="/x-key-1.jpeg"/>
                </Tweet>
                <Tweet
                    authorName="OpenAI Developers"
                    authorHandle="@OpenAIDevs"
                    date="20 Mar 2025"
                    authorAvatar={unavatarUrl('x', 'OpenAIDevs')}
                >
                    <Img className="w-full" src="/x-key-2.jpeg"/>
                </Tweet>
            </div>
        </FullscreenColor>

        <Txt className="justify">
            Często poleca się, by np. klucze i hasła trzymać w ustawieniach środowiska, a nie bezpośrednio w kodzie!
        </Txt>

        <center>
            <Fig screen className="w-3/4" src="/hardcoded-keys.png">
                Niestety, jak pokazuje praktyka, bardzo wiele LLMów podpowiada niebezpieczny sposób przechowywania
                kluczy! Wszystkie wpisy, gdzie widzisz <HL>Hardcoded</HL>, to błędny i potencjalnie niebezpieczny kod!
                Źródło: trufflesecurity.com.
            </Fig>
        </center>

        <Txt className="justify">
            Wyobraź sobie, że klucze i hasła to klucze do Twojego domu. Nie chcesz ich trzymać pod wycieraczką (w
            kodzie), tylko w bezpiecznym miejscu, do którego dostęp mają tylko zaufane osoby (ustawienia środowiska).
            Ustawienia środowiska to specjalne miejsce, w którym możesz przechowywać poufne informacje, do których
            dostęp ma tylko Twoja aplikacja na serwerze.
        </Txt>

        <AiPrompt
            qr={{id: 'sec-hardcoded-keys'}}
            prompt={
                `Zabezpiecz aplikację poprzez usunięcie wszystkich zahardkodowanych sekretów (haseł, kluczy API, danych połączeniowych itp.) z kodu źródłowego i zastąpienie ich bezpiecznym mechanizmem pobierania z konfiguracji środowiskowej.

**Kontekst:** Przechowywanie wrażliwych danych bezpośrednio w kodzie (hardcoding) jest bardzo niebezpieczną praktyką. Takie sekrety mogą łatwo wyciec poprzez systemy kontroli wersji (np. Git), logi lub przypadkowe udostępnienie kodu. Zamiast tego, sekrety powinny być wstrzykiwane do aplikacji w czasie jej uruchomienia, najczęściej za pomocą zmiennych środowiskowych. Twoim zadaniem jest zidentyfikowanie i usunięcie z kodu.

**Zadania dla Ciebie (AI):**

1.  **Skanowanie Kodu w Poszukiwaniu Sekretów:**
    *   Dokładnie przeanalizuj cały kod źródłowy aplikacji (w tym pliki konfiguracyjne, skrypty pomocnicze itp.).
    *   Zidentyfikuj wszelkie ciągi znaków lub zmienne, które wyglądają jak zahardkodowane sekrety:
        *   Hasła (np. do baz danych, usług zewnętrznych).
        *   Klucze API (np. do usług chmurowych, API firm trzecich).
        *   Tokeny (np. JWT secrets, tokeny dostępowe).
        *   Prywatne klucze kryptograficzne.
        *   Pełne dane połączeniowe (np. \`user:password@host:port/database\`).
    *   Zwróć szczególną uwagę na typowe nazwy zmiennych (\`PASSWORD\`, \`API_KEY\`, \`SECRET\`, \`DB_CONNECTION_STRING\` itp.) oraz na wzorce charakterystyczne dla kluczy i tokenów.
2.  **Refaktoryzacja Kodu:**
    *   Dla każdego zidentyfikowanego zahardkodowanego sekretu, zmodyfikuj kod w następujący sposób:
        *   **Usuń** zahardkodowaną wartość bezpośrednio z kodu.
        *   Zastąp ją kodem, który odczytuje odpowiednią wartość ze **zmiennej środowiskowej**. Użyj standardowych mechanizmów dostępu do zmiennych środowiskowych dla danego języka/frameworka (np. \`process.env.NAZWA_ZMIENNEJ\` w Node.js, \`os.environ.get('NAZWA_ZMIENNEJ')\` w Pythonie, \`System.getenv("NAZWA_ZMIENNEJ")\` w Javie).
        *   Nadaj zmiennym środowiskowym jasne i spójne nazwy (np. \`DATABASE_PASSWORD\`, \`STRIPE_SECRET_KEY\`).
    *   Pamiętaj, aby pliki env dodać do pliku .gitignore. Utwórz go, jeżeli nie istnieje.
3.  **Raportowanie Zmian i Wymaganych Zmiennych:**
    *   Przedstaw podsumowanie przeprowadzonych zmian.
    *   Wygeneruj listę **wszystkich nazw zmiennych środowiskowych**, których aplikacja będzie teraz oczekiwać do poprawnego działania. Ta lista jest kluczowa dla użytkownika, aby mógł poprawnie skonfigurować środowisko uruchomieniowe aplikacji.
    *   Opcjonalnie, możesz zasugerować utworzenie pliku \`.env.example\` (lub podobnego) z listą wymaganych zmiennych i przykładowymi (ale nieprawdziwymi) wartościami, który może być bezpiecznie dodany do kontroli wersji.

**Format odpowiedzi:** Zaprezentuj listę wykrytych i usuniętych sekretów (bez ich wartości!). Pokaż przykłady kodu przed i po refaktoryzacji. Na końcu przedstaw kompletną listę nazw zmiennych środowiskowych, które są teraz wymagane przez aplikację.
`
            }
        />

        <TitleWithFullscreenBg breakBefore Icon={ShieldCheck}>
            Zadbaj o nagłówki bezpieczeństwa
        </TitleWithFullscreenBg>

        <Txt className="justify">
            Nagłówki bezpieczeństwa to dodatkowe informacje, które Twoja aplikacja wysyła do przeglądarki użytkownika.
            Mówią one przeglądarce, jak ma się zachowywać, aby chronić użytkownika przed atakami. To tak, jakby dawać
            instrukcje ochroniarzowi, jak ma pilnować Twojego domu. Np. możesz zabronić wyświetlania Twojej strony
            wewnątrz innych stron (żeby ktoś nie podszył się pod Twoją aplikację) albo wymusić używanie bezpiecznego
            połączenia (HTTPS).
        </Txt>

        <Txt className="justify">
            To bardzo prosty mechanizm obrony, który łatwo obejść. Jednak z drugiej strony dodajesz go raz i zapominasz
            (na przykład paczką <HL>Helmet</HL> w Node.js). Więc warto to zrobić!
        </Txt>

        <Txt className="justify">
            Poniżej gotowy prompt, który możesz wykorzystać do tego zadania. Pamiętaj, aby po ich wprowadzeniu przetestować aplikację - gdyż coś mogło się zpesuć.
        </Txt>

        <AiPrompt
            qr={{id: 'sec-headers'}}
            prompt={
                `Wzmocnij bezpieczeństwo aplikacji webowej poprzez skonfigurowanie odpowiednich nagłówków HTTP związanych z bezpieczeństwem.

**Kontekst:** Nagłówki bezpieczeństwa HTTP to instrukcje wysyłane przez serwer do przeglądarki klienta, które pomagają chronić użytkowników przed różnymi atakami, takimi jak Cross-Site Scripting (XSS), Clickjacking, czy ataki typu Man-in-the-Middle. Implementacja tych nagłówków jest stosunkowo prostym, ale ważnym elementem obrony w głąb (defense in depth). Twoim zadaniem jest dodanie lub poprawienie konfiguracji tych nagłówków w aplikacji.

**Zadania dla Ciebie (AI):**

1.  **Identyfikacja Technologii:**
    *   Określ, jakiego frameworka webowego lub serwera HTTP używa aplikacja (np. Express.js/Node.js, Django/Python, Spring/Java, Nginx, Apache itp.). Jest to kluczowe do wybrania odpowiedniej metody konfiguracji nagłówków.
2.  **Analiza Obecnych Nagłówków:**
    *   Sprawdź, czy aplikacja już ustawia jakieś nagłówki bezpieczeństwa i jaka jest ich konfiguracja.
3.  **Implementacja Rekomendowanych Nagłówków:**
    *   Zmodyfikuj kod aplikacji lub konfigurację serwera, aby ustawić następujące kluczowe nagłówki bezpieczeństwa z odpowiednimi, bezpiecznymi wartościami:
        *   \`Strict-Transport-Security\` (HSTS): Wymusza użycie HTTPS. Ustaw odpowiedni czas \`max-age\` i rozważ dodanie \`includeSubDomains\` oraz \`preload\`.
        *   \`Content-Security-Policy\` (CSP): Definiuje dozwolone źródła zasobów (skrypty, style, obrazy itp.), znacząco ograniczając ryzyko XSS. Skonfiguruj politykę adekwatną do potrzeb aplikacji (może wymagać iteracyjnego dostosowania). Zacznij od restrykcyjnej polityki i stopniowo ją rozluźniaj w miarę potrzeb.
        *   \`X-Frame-Options\`: Zapobiega Clickjackingowi poprzez kontrolę, czy strona może być osadzona w ramkach (\`<iframe>\`, \`<frame>\`, \`<embed>\`, \`<object>\`). Ustaw na \`DENY\` lub \`SAMEORIGIN\`.
        *   \`X-Content-Type-Options\`: Zapobiega atakom typu MIME-sniffing. Ustaw na \`nosniff\`.
        *   \`Referrer-Policy\`: Kontroluje, jakie informacje o stronie odsyłającej (referer) są wysyłane w nagłówku \`Referer\`. Ustaw na bezpieczną wartość, np. \`strict-origin-when-cross-origin\` lub \`no-referrer\`.
        *   \`Permissions-Policy\` (dawniej \`Feature-Policy\`): Pozwala kontrolować, które funkcje przeglądarki (np. dostęp do kamery, mikrofonu, geolokalizacji) są dostępne dla strony. Skonfiguruj zgodnie z potrzebami aplikacji.
    *   Jeśli aplikacja używa Node.js z frameworkiem Express.js, **użyj biblioteki \`helmet\`** do łatwego zarządzania większością tych nagłówków. Dodaj \`helmet\` jako zależność (jeśli jeszcze jej nie ma) i zainicjuj ją w aplikacji.
    *   W przypadku innych technologii, zastosuj odpowiednie mechanizmy wbudowane we framework lub konfigurację serwera.
4.  **Raportowanie Zmian:**
    *   Przedstaw podsumowanie dodanych lub zmodyfikowanych nagłówków bezpieczeństwa.
    *   Zaprezentuj fragmenty kodu lub konfiguracji pokazujące wprowadzone zmiany.
    *   Jeśli dodano nowe zależności (np. \`helmet\`), wymień je.

**Format odpowiedzi:** Podsumuj wykonane działania. Pokaż kod lub konfigurację przed i po zmianach dla kluczowych modyfikacji. Wymień dodane zależności.

# Początek

W związku z dużą ingerencją powyższych ustawień w działanie aplikacji, może ona potencjalnie przestać działać. Dlatego zanim wykonasz powyższe zmiany, zapytaj użytkownika o każdy element mogący mieć wpływ na działanie aplikacji, takie jak klienci (przeglądarki, mobile), używane ustawienia, ciastka, połączenie SSL itd.

Dopiero później wprowadź zmiany, mając na względzie, że mogą być wymagane inne (luźniejsze) ustawienia na środowisku lokalnym, a inne na produkcyjnym.
`
            }
        />


        <TitleWithFullscreenBg breakBefore Icon={ShieldCheck}>
            Ustawiaj limity
        </TitleWithFullscreenBg>

        <Txt className="justify">
            Limity na określone działania są wyjątkowo istotne przy danych wejściowych i wyjściowych. Korzystaj
            z <HL>rate-limiterów</HL> i
            innych form obrony przed
            brute force.
        </Txt>

        <Txt className="justify">
            To prosty sposób zabezpieczenia się przed atakami typu <HL>brute force</HL> i <HL>DoS</HL>.
        </Txt>

        <Txt className="justify">
            Wyobraź sobie, że masz klub nocny. <HL>Rate limiter</HL> działa jak bramkarz, który wpuszcza tylko określoną
            liczbę osób na minutę. Dzięki temu, nawet jeśli przed klubem ustawi się tłum ludzi próbujących wejść na siłę
            (atak <HL>brute force</HL>), bramkarz ich powstrzyma i wpuści tylko tych, którzy są na liście gości lub
            wchodzą pojedynczo. To chroni klub przed przeciążeniem i zapewnia bezpieczeństwo bawiącym się w środku.
        </Txt>

        <AiPrompt
            qr={{id: 'sec-rate-limiter'}}
            prompt={
                `Zabezpiecz aplikację przed atakami typu brute-force i Denial-of-Service (DoS) poprzez wdrożenie mechanizmów ograniczania szybkości żądań (rate limiting) oraz limitów rozmiaru danych wejściowych.

**Kontekst:** Aplikacje bez odpowiednich limitów są podatne na ataki polegające na wysyłaniu ogromnej liczby żądań (np. próby odgadnięcia hasła metodą brute-force) lub bardzo dużych żądań (np. w celu wyczerpania zasobów serwera - DoS). Podobnie, limity rozmiaru danych wejściowych zapobiegają atakom wykorzystującym nadmierne zużycie pamięci lub przepustowości. Twoim zadaniem jest zaimplementowanie tych mechanizmów ochronnych.

**Zadania dla Ciebie (AI):**

1.  **Identyfikacja Krytycznych Punktów:**
    *   Przeanalizuj kod aplikacji i zidentyfikuj punkty końcowe (endpoints) oraz akcje, które powinny podlegać ograniczeniom:
        *   **Rate Limiting:** Szczególnie punkty logowania, resetowania hasła, rejestracji, wszelkie operacje wymagające uwierzytelnienia, a także publiczne API lub punkty końcowe intensywnie wykorzystujące zasoby.
        *   **Limity Rozmiaru:** Punkty końcowe akceptujące dane wejściowe od użytkownika, zwłaszcza te obsługujące przesyłanie plików (file uploads), duże ciała żądań (request bodies, np. JSON, XML), długie parametry zapytań (query parameters) lub duże liczby elementów w tablicach/listach.
2.  **Implementacja Rate Limiting:**
    *   Wybierz i zintegruj odpowiednią bibliotekę lub middleware do rate limitingu, pasującą do stosu technologicznego aplikacji (np. \`express-rate-limit\` dla Node.js/Express, mechanizmy throttling w Django REST Framework, \`AspNetCoreRateLimit\` dla ASP.NET Core itp.). Jeśli odpowiednia biblioteka nie jest jeszcze używana, dodaj ją jako zależność.
    *   Skonfiguruj mechanizm rate limitingu dla zidentyfikowanych punktów końcowych. Ustaw **rozsądne limity** (np. maksymalna liczba żądań na minutę/godzinę z danego adresu IP lub dla danego użytkownika). Zastosuj bardziej restrykcyjne limity dla operacji szczególnie wrażliwych (np. logowanie).
    *   Zmodyfikuj kod aplikacji, aby aktywować i zastosować skonfigurowany rate limiter.
3.  **Implementacja Limitów Rozmiaru Danych:**
    *   Skonfiguruj serwer webowy (np. Nginx, Apache) lub middleware aplikacji, aby ustawić maksymalny dozwolony rozmiar ciała żądania HTTP (np. \`client_max_body_size\` w Nginx). Jeżeli nie masz do tego dostępu, koniecznie poinformuj użytkownika, jak należy to zrobić.
    *   W kodzie aplikacji dodaj walidację sprawdzającą długość ciągów znaków, rozmiar tablic/list oraz maksymalny rozmiar przesyłanych plików w odpowiednich punktach przetwarzania danych wejściowych. Odrzucaj żądania przekraczające ustalone limity.
    *   Zmodyfikuj kod, aby wprowadzić te walidacje i konfiguracje.
4.  **Komentarze i Raportowanie:**
    *   Przedstaw podsumowanie wdrożonych limitów (zarówno rate limiting, jak i limitów rozmiaru), wskazując, gdzie zostały zastosowane i jakie wartości zostały ustawione.
    *   Wymień wszelkie nowe zależności, które zostały dodane do projektu.

**Format odpowiedzi:** Podsumuj wykonane działania. Pokaż kod lub konfigurację przed i po zmianach dla kluczowych modyfikacji. Wymień dodane zależności i przedstaw listę zastosowanych limitów.
`
            }
        />


        <TitleWithFullscreenBg breakBefore Icon={ShieldCheck}>
            Dbaj o bezpieczeństwo swoich paczek i regularnie sprawdzaj ich podatności
        </TitleWithFullscreenBg>

        <Txt className="justify">
            Np. w Node.js używaj <HL>npm audit</HL>.
        </Txt>

        <Txt className="justify">
            Pomyśl o swoich paczkach jak o składnikach, z których budujesz swoją aplikację. Te składniki pochodzą z
            różnych źródeł i mogą zawierać błędy lub luki bezpieczeństwa (podatności). Regularne sprawdzanie paczek to
            jak przeglądanie listy składników i upewnianie się, że żaden z nich nie jest przeterminowany lub
            skażony. <HL>Narzędzie npm audit</HL> w Node.js pomaga Ci w tym, skanując Twoje paczki w poszukiwaniu
            znanych problemów i podpowiadając, jak je naprawić.
        </Txt>

        <Txt className="justify">
            Dotyczy to również wersji środowisk, np. Node. Upewnij się, że instalujesz poprawki bezpieczeństwa. Np.
            <HL>OpenSSL</HL> potrafi dosyć często mieć problemy.
        </Txt>

        <Txt className="justify">
            Poniższy prompt nie musi być wklejony do kodującego asystenta AI. Wystarczy, że zapytasz o to ulubiony chat
            AI.
        </Txt>

        <PB/>

        <AiPrompt
            qr={{id: 'sec-packages-audit'}}
            prompt={
                `Korzystam z technologii [nazwa wszystkich głównych technologii - frontendowych, backendowych i frameworków, np. Node.js z NestJS i React na froncie] do zrobienia aplikacji.

Chcę zaudytować, czy wykorzystuję paczki, komponenty i biblioteki, które są aktualne i bezpieczne.

Napisz mi prostą instrukcję krok po kroku, która powie mi, w jaki sposób mogę dokonać audytu wszystkich posiadanych paczek, komponentów, bibliotek itd. Przykładowo w node jest to \`npm audit\`, a w GitHub istnieje Dependabot. Wytłumacz mi dokładnie, z czego mam skorzystać i jak sprawdzić bezpieczeństwo.
`
            }
        />
    </>
)