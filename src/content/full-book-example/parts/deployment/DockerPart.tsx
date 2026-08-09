import {TitleWithFullscreenBg} from "@/book-elements/elements/TitleWithFullscreenBg/TitleWithFullscreenBg.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

export const DockerPart = () => (
    <>
        <TitleWithFullscreenBg className="toc" breakBefore>
            Docker
        </TitleWithFullscreenBg>

        <Txt className="justify">
            Docker to narzędzie, które upraszcza uruchamianie aplikacji. Wyobraź sobie, że pakujesz całą swoją
            aplikację, wraz ze wszystkim, czego potrzebuje do działania (biblioteki, ustawienia, itp.), do jednego
            "kontenera". Ten kontener możesz potem łatwo przenieść i uruchomić na dowolnym komputerze, który ma
            zainstalowanego Dockera.
        </Txt>

        <Txt className="justify">
            Sama <HL>konfiguracja Dockera może być jednak trudna i zawierać wiele pułapek</HL>, szczególnie dla osób
            nietechnicznych. Tworzenie poprawnych plików konfiguracyjnych (Dockerfile, docker-compose) wymaga pewnej wiedzy
            i doświadczenia.
        </Txt>

        <Txt className="justify">
            Główną zaletą Dockera jest to, że rozwiązuje on problemy związane z różnicami w środowiskach
            uruchomieniowych. Dzięki niemu uruchomienie aplikacji gdziekolwiek staje się bardzo proste. Nie musisz się
            martwić, czy na danym serwerze są zainstalowane odpowiednie wersje bibliotek, czy konfiguracja jest
            prawidłowa. Docker zapewnia, że aplikacja zawsze będzie działać tak samo.
        </Txt>

        <Sidenote>
            A oto stary żart programistów:
            <br/><br/>
            - Apka nie działa!
            <br/>
            - U mnie działa!
            <br/>
            - Przecież nie damy Klientowi Twojego komputera!
            <br/><br/>
            <HL>Tak właśnie narodził się Docker :)</HL>
        </Sidenote>

        <Txt className="justify">
            Zdecydowana większość nowoczesnych platform deploymentu, takich jak chmury (np. AWS, Google Cloud, Azure) czy
            PaaS (Platform as a Service, np. Heroku, Netlify, Vercel), zawsze wspiera Dockera. Właśnie dlatego warto
            go poznać i używać.
        </Txt>

        <PB/>

        <h3>Jak skonfigurować Dockera?</h3>

        <Txt className="justify">
            Mimo tego, że przygotowanie Dockera dla Twojego projektu może być potencjalnie trudne, to AI radzi sobie z tym zadaniem świetnie! Oto gotowa komenda, z której możesz skorzystać:
        </Txt>

        <AiPrompt
            qr={{id: 'dockerize-app'}}
            prompt={
`Przeanalizuj kod źródłowy aplikacji i na jego podstawie wygeneruj optymalny plik \`Dockerfile\` oraz plik \`docker-compose.yml\` do skonteneryzowania aplikacji i jej potencjalnych zależności.

**Kontekst:** Chcę stworzyć środowisko deweloperskie i produkcyjne dla aplikacji. Wykorzystaj Dockera, aby ułatwić jej uruchamianie i zapewnić spójność środowiska.

**Instrukcje dla LLM:**

1.  **Analiza Kodu:** Dokładnie przeanalizuj poniższy kod źródłowy aplikacji. Zwróć szczególną uwagę na:
    *   **Język programowania i framework:** Zidentyfikuj główną technologię (np. Node.js, Python, PHP, Java, Go) i używany framework (np. Express, Django, Laravel, Spring Boot).
    *   **Zarządzanie zależnościami:** Znajdź pliki definicji zależności (np. \`package.json\`, \`requirements.txt\`, \`composer.json\`, \`pom.xml\`, \`go.mod\`) i określ używany menedżer pakietów.
    *   **Wersje:** Jeśli to możliwe, określ wymaganą wersję języka/środowiska uruchomieniowego (np. z \`engines\` w \`package.json\`, \`.python-version\`, konfiguracji builda). Jeśli nie jest jawnie określona, użyj rozsądnej, stabilnej wersji LTS jako domyślnej.
    *   **Struktura projektu:** Zrozum strukturę katalogów, lokalizację kodu źródłowego i potencjalnych plików konfiguracyjnych.
    *   **Kroki budowania:** Zidentyfikuj, czy aplikacja wymaga kroku kompilacji lub budowania (np. transpilacja TypeScript/React, budowanie Javy/Go) na podstawie skryptów (\`package.json\` -> \`scripts\`), plików builda (\`Makefile\`, \`pom.xml\`) lub konwencji. Określ katalog wyjściowy, jeśli istnieje.
    *   **Uruchamianie aplikacji:** Znajdź polecenie używane do uruchomienia serwera lub głównego procesu aplikacji (np. w \`scripts\` w \`package.json\`, \`Procfile\`, kodzie startowym).
    *   **Ekspozycja portów:** Zidentyfikuj port, na którym aplikacja nasłuchuje wewnętrznie (często w kodzie lub konfiguracji).
    *   **Zmienne środowiskowe:** Wyszukaj w kodzie odwołania do zmiennych środowiskowych (np. \`process.env.VAR\`, \`os.environ.get('VAR')\`, \`getenv('VAR')\`) i stwórz listę wymaganych zmiennych.
    *   **Zależności zewnętrzne:** Spróbuj zidentyfikować na podstawie używanych bibliotek lub konfiguracji, czy aplikacja wymaga zewnętrznych usług, takich jak bazy danych (np. PostgreSQL, MySQL, MongoDB) lub systemy cache (np. Redis).

2.  **Generowanie \`Dockerfile\`:**
    *   Na podstawie analizy stwórz plik \`Dockerfile\`.
    *   Wybierz odpowiedni obraz bazowy (uwzględniając język i wersję).
    *   Zaimplementuj kopiowanie niezbędnych plików (kod źródłowy, pliki zależności).
    *   Dodaj kroki instalacji zależności.
    *   Jeśli wymagany jest krok budowania, zaimplementuj go. Rozważ użycie **multi-stage builds** (szczególnie dla środowiska produkcyjnego), aby zminimalizować rozmiar finalnego obrazu (oddzielając środowisko budowania od środowiska uruchomieniowego).
    *   Określ poprawne polecenie \`CMD\` lub \`ENTRYPOINT\` do uruchomienia aplikacji.
    *   Użyj instrukcji \`EXPOSE\`, aby zadeklarować port wewnętrzny aplikacji.
    *   Zastosuj dobre praktyki: odpowiednia kolejność instrukcji dla cache'owania warstw, uruchamianie aplikacji jako użytkownik non-root (jeśli to możliwe i bezpieczne).
    *   Dodaj podstawowe komentarze wyjaśniające kluczowe kroki.

3.  **Generowanie \`docker-compose.yml\`:**
    *   Stwórz plik \`docker-compose.yml\` (użyj wersji \`3.8\` lub nowszej).
    *   Zdefiniuj główną usługę (\`service\`) dla Twojej aplikacji, używając wygenerowanego \`Dockerfile\` (poprzez \`build: .\` lub wskazanie kontekstu).
    *   **Na podstawie zidentyfikowanych zależności zewnętrznych (punkt 1):** Dodaj odpowiednie usługi (np. \`postgres\`, \`mysql\`, \`redis\`) używając oficjalnych obrazów. Skonfiguruj podstawowe zmienne środowiskowe dla tych usług (np. hasła, nazwy użytkowników/baz - użyj bezpiecznych, przykładowych wartości lub wskaż potrzebę użycia pliku \`.env\`).
    *   Skonfiguruj mapowanie portów dla głównej usługi aplikacji (np. \`ports: - "8080:3000"\` - mapując port hosta na port kontenera).
    *   Skonfiguruj wolumeny (\`volumes\`) dla usług wymagających trwałości danych (głównie bazy danych i plików uploadowanych przez użytkowników).
    *   Skonfiguruj przekazywanie wymaganych zmiennych środowiskowych do usługi aplikacji (możesz zasugerować użycie pliku \`.env\` poprzez \`env_file: .env\` lub zdefiniować je bezpośrednio w sekcji \`environment\`).
    *   **Dla środowiska deweloperskiego:** Skonfiguruj montowanie kodu źródłowego jako wolumen (\`volumes: - .:/app\`), aby umożliwić hot-reloading (jeśli aplikacja/framework to wspiera). Upewnij się, że \`node_modules\` (lub odpowiednik) jest obsługiwany poprawnie (np. przez dodatkowy anonimowy wolumen).
    *   Dodaj podstawowe komentarze wyjaśniające strukturę pliku.

4.  **Środowisko Docelowe:**
        *   Jeśli to możliwe, przedstaw warianty lub użyj technik pozwalających na rozróżnienie, np. przez różne pliki compose lub profile)
`
            }
        />
    </>
);