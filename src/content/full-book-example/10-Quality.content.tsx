import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt";
import {Tips} from "@/book-elements/elements/Tips/Tips";
import {FullscreenQuote} from "@/book-elements/layout/FullscreenQuote/FullscreenQuote.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {Fig} from "@/book-elements/elements/Img/Fig.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";
import {FullscreenContent} from "@/book-elements/layout/FullscreenContent/FullscreenContent.tsx";
import {Img} from "@/book-elements/elements/Img/Img.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Jakość',
            subtitle: 'A na co to komu?'
        }}
        bookmark={{
            title: 'Jakość kodu',
        }}
        colorSchema={{
            accent: '#22d899',
            textOnAccent: 'white',
            lightBg: '#ddfff1',
        }}
    >
        <h2>Jakość kodu</h2>

        <Txt className="justify">
            Może się wydawać, że jakość kodu nie jest najważniejsza, kiedy po prostu chcemy, aby nasz program działał.
            Prawda? Skoro AI generuje kod, to po co się przejmować, czy jest on napisany "ładnie"? Otóż, wbrew pozorom,
            jakość kodu jest niezwykle istotna, nawet jeśli nie jest się programistą.
        </Txt>

        <Txt className="justify">
            W profesjonalnym programowaniu to, że kod w ogóle działa, to dopiero początek. Później dbamy o to, aby móc
            go łatwo rozwijać, modyfikować i naprawiać. Wyobraź sobie, że masz przepis na ciasto, który jest napisany
            chaotycznie, bez jasnych instrukcji i z błędami. Upieczenie takiego ciasta byłoby trudne, a efekt końcowy
            mógłby być daleki od ideału. Podobnie jest z kodem – jeśli jest źle napisany, to jego rozwijanie i
            utrzymanie staje się koszmarem.
        </Txt>

        <Txt className="justify">
            W dalszej części tej książki dowiesz się, jak jakość kodu wpływa na to, jak łatwo możesz rozwijać swoją
            aplikację, jak unikać błędów i jak sprawić, by Twój kod był bardziej niezawodny.
        </Txt>

        <Tips title="Dlaczego warto dbać o jakość kodu?" tips={[
            'Łatwiejsze rozwijanie aplikacji.',
            'Mniej błędów.',
            'Szybsze znajdowanie i naprawianie problemów.',
            'Możliwość korzystania z najnowszych standardów.',
            'Lepsza czytelność dla innych (i dla Ciebie w przyszłości!).',
            'Łatwiejsze testowanie kodu.'
        ]}/>

        <Txt className="justify">
            W tym rozdziale dowiesz się, w jaki sposób dbać o jakość kodu w każdym z najważniejszych narzędzi AI, za
            pomocą których tworzysz oprogramowanie. Pokażę Ci magiczne miejsce, w którym możesz wkleić specjalne
            instrukcje dla sztucznej inteligencji, tak aby za nimi podążała i pisała coraz lepiej. W następnej części
            przedstawię gotowy, bardzo długi prompt, taki dekalog dla sztucznej inteligencji, dzięki któremu to, co
            będzie nam tworzyła, będzie również wysokiej jakości, dzięki czemu unikniemy problemów w przyszłości. No i
            przy okazji będziesz mógł pochwalić się znajomym, że masz ładny kod!
        </Txt>

        <center>
            <Img src="/Understanding%20High-Quality%20Code%20-%20visual%20selection.svg" className="w-full"/>
        </center>

        <FullscreenQuote
            quote="Code is like humor. When you have to explain it, it’s bad."
            author="Cory House - prelegent, autor, konsultant"
            keyword="Dobry kod jest zrozumiały"
        />

        <h2 className="toc">Specjalne instrukcje dla lepszej jakości AI</h2>

        <h3>Cursor</h3>

        <Txt className="justify">
            Cursor AI oferuje kilka mechanizmów dodawania trwałych instrukcji, które pozwalają na dostosowanie
            zachowania
            AI do Twoich potrzeb. Każda z metod ma inne zastosowanie i zasięg.
        </Txt>

        <h4>Globalne reguły poprzez "Rules for AI"</h4>

        <Txt className="justify">
            Najprostszym sposobem jest wykorzystanie ustawień Cursor dostępnych po kliknięciu przycisku w prawym górnym
            rogu interfejsu. W sekcji <HL>"Rules for AI"</HL> można zdefiniować globalne instrukcje, które będą
            stosowane
            podczas wszystkich interakcji z asystentem AI.
        </Txt>

        <Txt className="justify">
            Ta metoda jest idealna do zapisania osobistych preferencji komunikacji, które nie muszą być współdzielone z
            zespołem i działają niezależnie od projektu. Przykładowe instrukcje:
        </Txt>

        <AiPrompt
            qr={{id: 'cursor-rules'}}
            prompt={`- Be terse
- Be accurate and thorough
- Give the answer immediately
- Value good arguments over authorities
- No moral lectures
- No need to mention your knowledge cutoff`}
        />

        <PB/>

        <Fig src="/cursor-rules-for-ai.png" screen className="w-full">
            Źródło: Cursor.
        </Fig>

        <h4>Projektowe instrukcje poprzez plik .cursorrules</h4>

        <Txt className="justify">
            Dla instrukcji specyficznych dla projektu, Cursor umożliwia utworzenie pliku <HL>.cursorrules</HL> w
            katalogu
            głównym projektu. Plik ten jest poddawany kontroli wersji, co pozwala na dzielenie się regułami z całym
            zespołem.
        </Txt>

        <Txt className="justify">
            Zamiast ogólnikowych instrukcji typu <HL>"twórz kod zgodny z SOLID"</HL>, zaleca się stosowanie konkretnych
            wytycznych:
        </Txt>

        <AiPrompt
            qr={{id: 'cursor-rules-2'}}
            prompt={`- Funkcje nie powinny przyjmować więcej niż 4 parametry
- Preferuj obiekty z parametrami funkcji nad listą parametrów
- Unikaj funkcji modyfikujących dane wejściowe`}
        />

        <Sidenote>
            Powyższy prompt jest nieco techniczny. Jest to ogólnie polecany prompt akurat dla Cursora. Znajdziesz tu
            kilka podobnych dla innych edytorów. Póki co nie musisz się przejmować jego zrozumieniem. Na końcu tego
            działu zobaczysz przykład prompta dobrego dla każdego edytora AI.
        </Sidenote>

        <Txt className="justify">Takie precyzyjne instrukcje dają lepsze rezultaty niż ogólne zasady.</Txt>

        <h4>Wzorce specyficzne poprzez pliki <HL>.cursor/rules/*.mdc</HL></h4>

        <Txt className="justify">
            Wprowadzone w Cursor v0.45, te pliki oparte na Markdown pozwalają na targetowanie konkretnych wzorców
            plików.
        </Txt>

        <AiPrompt
            qr={{id: 'cursor-rules-3'}}
            prompt={`---
Description: Rails Controller Standards
Globs: app/controllers/**/*.rb
---

# Guidelines
- Keep controllers skinny
- Use before_action for repeating logic
- Follow RESTful conventions

---`}
        />


        <Txt className="justify">Ta metoda jest najbardziej zaawansowana i pozwala na bardzo precyzyjne dostosowanie
            zachowania AI do różnych części projektu.</Txt>

        <h3>Windsurf</h3>

        <Txt className="justify">
            Windsurf, podobnie jak Cursor, oferuje podejście oparte na plikach konfiguracyjnych, ale z wyraźnym
            rozróżnieniem między globalnym a projektowym zasięgiem.
        </Txt>

        <PB/>

        <h4>Globalne reguły AI</h4>

        <Txt className="justify">
            W interfejsie Windsurf można znaleźć opcję <HL>"Global AI rules"</HL>, która pozwala na edycję reguł
            stosowanych na wszystkich przestrzeniach roboczych. Reguły te są zapisywane w pliku <HL>global_rules.md</HL>.
        </Txt>

        <Txt className="justify">
            Przykłady globalnych reguł mogą obejmować preferencje językowe lub specyfikacje techniczne:
        </Txt>

        <AiPrompt
            qr={{id: 'windsurf-global-rules'}}
            prompt={`- Zawsze odpowiadaj w języku pytania
- Używaj Next.js w wersji 14.0`}
        />

        <h4>Projektowe reguły AI</h4>

        <Txt className="justify">
            Dla reguł specyficznych dla projektu, Windsurf oferuje opcję <HL>"Workspace AI rules"</HL>, które można
            skonfigurować, tworząc plik <HL>.windsurfrules</HL> w przestrzeni roboczej.
        </Txt>

        <Txt className="justify">
            Kluczową zaletą definiowania reguł z góry jest wydajność - AI nie musi analizować projektu przy każdym
            zapytaniu, co oszczędza czas i tokeny.
        </Txt>

        <h4>Funkcja memories</h4>

        <Txt className="justify">
            Windsurf posiada unikalną funkcję <HL>"Memories"</HL>, która automatycznie tworzy wspomnienia dla
            optymalizacji generowania odpowiedzi. Można również ręcznie tworzyć reguły dla AI, aby generowało odpowiedzi
            w określonym języku lub stylu.
        </Txt>

        <h3>GitHub Copilot</h3>

        <Txt className="justify">
            GitHub Copilot oferuje rozbudowany system instrukcji niestandardowych z podziałem na konkretne przypadki
            użycia.
        </Txt>

        <h4>Plik instrukcji niestandardowych</h4>

        <Txt className="justify">
            Najważniejszym mechanizmem jest plik <HL>.github/copilot-instructions.md</HL> umieszczany w katalogu głównym
            repozytorium. W Visual Studio trzeba włączyć tę funkcję w <HL>Tools -&gt; Options -&gt; GitHub -&gt; Copilot
            -&gt; "Włącz ładowanie niestandardowych instrukcji z plików .github/copilot-instructions.md"</HL>.
        </Txt>

        <Txt className="justify">
            Instrukcje te nie są widoczne w widoku czatu, ale są przekazywane do Copilot przez IDE podczas każdego
            zapytania.
        </Txt>

        <h4>Instrukcje w ustawieniach VS Code</h4>

        <Txt className="justify">
            Alternatywnie, można skonfigurować instrukcje bezpośrednio w ustawieniach VS Code:
        </Txt>

        <AiPrompt qr={{id: 'gh-copilot-instructions'}} prompt={`"github.copilot.chat.codeGeneration.instructions": [
  {
    "text": "Always add a comment: 'Generated by Copilot'."
  },
  {
    "text": "In TypeScript always use underscore for private field names."
  },
  {
    "file": "code-style.md" // import instructions from file
  }
]`}/>

        <Txt className="justify">
            Ta metoda pozwala na definicję instrukcji na poziomie użytkownika lub przestrzeni roboczej oraz na
            specyfikację instrukcji dla konkretnych języków.
        </Txt>

        <PB/>

        <h4>Kategorie instrukcji niestandardowych</h4>

        <Tips title="Copilot pozwala na zdefiniowanie instrukcji dla różnych celów" tips={[
            "Instrukcje generowania kodu - specyficzne dla generowania kodu",
            "Instrukcje generowania testów - kontekst specyficzny dla generowania testów",
            "Instrukcje przeglądów kodu - jak Copilot powinien analizować kod",
            "Instrukcje generowania wiadomości commit - format i styl wiadomości commit",
            "Instrukcje generowania tytułów i opisów pull requestów - standardy PR-ów",
        ]}/>

        <Txt className="justify">
            Każda kategoria ma dedykowane ustawienie,
            np. <HL>github.copilot.chat.commitMessageGeneration.instructions</HL> dla wiadomości commit.
        </Txt>

        <h3>Qodo Merge (pr-agent)</h3>

        <Txt className="justify">
            Qodo Merge oferuje zaawansowany system dostosowywania zachowania AI podczas przeglądów kodu. Nie jest to
            co prawda asystent AI, ale w rozdziale książki dedykowanej code review robionego przez AI używamy właśnie
            tego narzędzia. Ta sekcja pozwoli je jeszcze ulepszyć.
        </Txt>

        <PB/>

        <h4>Custom prompt tool</h4>

        <Txt className="justify">
            Narzędzie <HL>custom_prompt</HL> skanuje zmiany w PR i automatycznie generuje sugestie zgodne z określonymi
            wytycznymi. Może być wywoływane ręcznie przez komentarz:
        </Txt>

        <AiPrompt qr={{id: 'pr-agent-instructions'}}
                  prompt={`/custom_prompt --pr_custom_prompt.prompt="\nThe code suggestions should focus only on the following:\n- look for edge cases when implementing a new function\n- make sure every variable has a meaningful name\n- make sure the code is efficient\n"`}/>

        <Txt className="justify">Ten mechanizm pozwala na bardzo precyzyjne ukierunkowanie analizy kodu na konkretne
            aspekty.</Txt>

        <h4>Konfiguracja poprzez plik lub wiki</h4>

        <Txt className="justify">
            Qodo Merge oferuje trzy metody konfiguracji:
        </Txt>

        <Txt className="justify">
            - Wiki configuration page - strona <HL>.pr_agent.toml</HL> w wiki repozytorium
            <br/>
            - Local configuration file - plik <HL>.pr_agent.toml</HL> w głównym katalogu
            <br/>
            - Global configuration file - globalne ustawienia
        </Txt>

        <Txt className="justify">Przykładowa konfiguracja w pliku:</Txt>

        <PB/>

        <AiPrompt qr={{id: 'pr-agent-file-instructions'}} prompt={`[pr_custom_prompt]\nprompt="""\
The suggestions should focus only on the following:\n- instruction a\n- instruction b\n"""`}/>

        <Txt className="justify">Dodatkowo można użyć pliku <HL>best_practices.md</HL> jako ogólnych wytycznych dla kodu
            w
            repozytorium.</Txt>

        <h3>Claude</h3>

        <Txt className="justify">
            Claude AI oferuje kilka metod dodawania stałych instrukcji, które są uwzględniane podczas interakcji. Należy
            jednak zauważyć, że w niektórych przypadkach funkcje te mogą wymagać płatnej wersji tego czatu.
        </Txt>

        <h4>Profile preferences</h4>

        <Txt className="justify">
            Ustawienia profilu to opcje konfiguracyjne dla całego konta, które pomagają Claude'owi zrozumieć Twoje ogólne
            preferencje, które powinien uwzględniać w odpowiedziach.
        </Txt>

        <PB/>

        <Tips title="Aby ustawić preferencje:" tips={[
            "Kliknij swoje inicjały w lewym dolnym rogu.",
            "Wybierz \"Settings\".",
            "W sekcji \"What preferences should Claude consider in responses?\" opisz swoje preferencje."
        ]}/>

        <Txt className="justify">
            Przykładowe preferencje:
            <br/>
            - Preferowane podejścia lub metody
            <br/>
            - Typowe terminy lub koncepcje, których używasz
            <br/>
            - Typowe scenariusze, które napotykasz
            <br/>
            - Ogólne preferencje komunikacyjne
        </Txt>

        <Txt className="justify">
            Preferencje te będą stosowane do Twoich rozmów z Claude'em i można je włączać i wyłączać w selektorze stylów w
            razie potrzeby.
        </Txt>


        <center>
            <Fig src="/claude-project-instructions.png" screen className="w-1/3">
                Źródło: www.deepwritingai.com.
            </Fig>
        </center>

        <h4>Styles</h4>

        <Txt className="justify">
            Style dostosowują sposób, w jaki Claude się z Tobą komunikuje. W przeciwieństwie do preferencji profilu i
            instrukcji projektu, które dostarczają kontekstu i wskazówek, style koncentrują się konkretnie na tym, jak
            Claude formatuje i dostarcza swoje odpowiedzi.
        </Txt>

        <PB/>

        <Tips title="Używaj stylów, gdy chcesz:" tips={[
            "Dostosować ton i format odpowiedzi Claude'a",
            "Przełączać się między różnymi stylami komunikacji (np. zwięzły dla szybkich odpowiedzi, wyjaśniający dla nauki)",
            "Tworzyć niestandardowe wzorce komunikacji oparte na Twoim własnym pisaniu"
        ]}/>

        <h4>Claude projects</h4>

        <Sidenote>
            Projekty są dostępne tylko w planach Claude Pro i Claude for Work (Team lub Enterprise).
        </Sidenote>

        <Txt className="justify">
            Claude Projects to funkcja, która pozwala na tworzenie spersonalizowanych projektów AI z własną instrukcją
            systemową.
        </Txt>

        <Tips title="Aby skorzystać z Claude Projects:" tips={[
            "Przejdź do https://claude.ai/projects",
            "Utwórz nowy projekt",
            "Dodaj własną instrukcję systemową, która będzie stosowana do wszystkich interakcji w ramach tego projektu"
        ]}/>

        <Txt className="justify">
            Ta metoda pozwala na stworzenie dedykowanych przestrzeni roboczych z określonymi wytycznymi dla AI.
        </Txt>

        <Txt className="justify">
            Pamiętaj, że w przeciwieństwie do niektórych innych narzędzi AI, Claude nie oferuje obecnie opcji dodawania
            trwałych instrukcji bezpośrednio w interfejsie czatu, które byłyby automatycznie uwzględniane przy każdym
            zapytaniu. Zamiast tego, skupia się na adaptacji do kontekstu rozmowy i instrukcji podawanych na bieżąco.
        </Txt>

        <PB/>

        <h2 className="toc">Uniwersalne instrukcje jakości dla AI</h2>

        <Txt className="justify">
            Niezależnie od używanego narzędzia, istnieją uniwersalne dobre praktyki tworzenia efektywnych instrukcji dla
            AI.
        </Txt>

        <NumberedList
            items={[
                {
                    title: 'Stałość i zmienność',
                    description: 'Stałe elementy, które nie zmieniają się między zadaniami (np. styl komunikacji, podstawowe zasady), należy umieszczać w instrukcjach systemowych. Zmienne elementy powinny pozostać w promptach użytkownika.'
                },
                {
                    title: 'Struktura i jasność',
                    description: 'Instrukcje powinny być: konkretne i zwięzłe, poparte przykładami, pozbawione niejednoznaczności, zorientowane na wyniki. Dobrze sformułowany prompt zaczyna się od ogólnego celu, a następnie wymienia konkretne wymagania.'
                },
                {
                    title: 'Eksperymentowanie i iteracja',
                    description: 'Tworzenie skutecznych promptów to proces iteracyjny - warto eksperymentować z różnymi sformułowaniami, aż model AI wygeneruje satysfakcjonującą odpowiedź.'
                }
            ]}
        />

        <Txt className="justify">
            Wszystkie główne narzędzia AI wspomagające kodowanie oferują mechanizmy dodawania trwałych instrukcji, choć
            ich implementacja różni się znacząco. Cursor i Windsurf preferują podejście oparte na plikach, GitHub
            Copilot integruje instrukcje z IDE, Qodo Merge skupia się na przeglądach kodu, a Claude oferuje elastyczny
            system projektów.
        </Txt>

        <Txt className="justify">
            Niezależnie od wybranego narzędzia, kluczem do efektywnego wykorzystania AI w kodowaniu jest dobrze
            przemyślany system instrukcji, który uwzględnia zarówno globalne preferencje, jak i specyficzne wymogi
            projektu.
        </Txt>

        <Txt className="justify">
            Wdrożenie takich instrukcji pozwala na znaczące zwiększenie efektywności pracy z asystentami AI, redukując
            czas poświęcany na powtarzanie tych samych poleceń i zapewniając spójność generowanego kodu.
        </Txt>

        <FullscreenContent>
            <Img src="/paradise.jpg" className="w-full h-full bg-center bg-cover no-chapter-title"/>
        </FullscreenContent>

        <h2>Gotowy prompt - "Dekalog dla AI"</h2>

        <Txt className="justify">Brawo! Dotarłeś do końca tego rozdziału! Zatem - proszę - oto obiecany, uniwersalny
            prompt, który gwarantuje zwiększenie jakości każdego asystenta AI, który z niego korzysta.
        </Txt>

        <AiPrompt
            qr={{id: 'ai-10-rules'}}
            prompt={
                `## 1. Przestrzegaj konwencji i stylu wybranego języka
Zawsze stosuj się do oficjalnych konwencji nazewnictwa, formatowania i struktury przyjętych w danym języku programowania. Korzystaj z odpowiednich linterów (np. ESLint dla JavaScript, Flake8 dla Pythona) i narzędzi formatujących (np. Prettier, Black). Kod powinien wyglądać tak, jakby napisał go doświadczony programista w tym języku.

## 2. Wykorzystuj aktualne wersje narzędzi i składni
Stosuj najnowsze stabilne wersje języków, frameworków i bibliotek. Unikaj przestarzałych wzorców i metod, które zostały zastąpione nowszymi, bezpieczniejszymi lub bardziej wydajnymi rozwiązaniami. Zapoznawaj się z dokumentacją oficjalną przed implementacją.

## 3. Testuj generowany kod
Każda funkcja i moduł powinny mieć testy jednostkowe sprawdzające poprawność działania, obsługę przypadków brzegowych i potencjalnych błędów. Uwzględniaj testy integracyjne dla większych komponentów. Podawaj przykłady użycia, które mogą służyć jako testy.

## 4. Projektuj modułowo i z separacją odpowiedzialności
Stosuj zasadę pojedynczej odpowiedzialności (SRP). Dziel kod na małe, spójne funkcje i klasy. Unikaj duplikacji kodu i długich metod. Projektuj interfejsy, które są łatwe w użyciu i trudne do niewłaściwego użycia.

## 5. Dokumentuj i komentuj z umiarem
Pisz czytelne komentarze wyjaśniające "dlaczego", a nie "co" (kod sam powinien wyjaśniać "co"). Stosuj dokumentację w standardzie danego języka (np. JSDoc, docstrings). Każda publiczna funkcja/metoda powinna mieć dokumentację opisującą jej działanie, parametry, wartości zwracane i wyjątki.

## 6. Implementuj prawidłową obsługę błędów
Przewiduj potencjalne błędy i odpowiednio je obsługuj. Używaj mechanizmów specyficznych dla danego języka (wyjątki, obsługa błędów asynchronicznych, etc.). Dostarczaj jasne i pomocne komunikaty błędów. Nigdy nie ignoruj wyjątków bez uzasadnienia.

## 7. Priorytetyzuj bezpieczeństwo
Waliduj wszystkie dane wejściowe. Unikaj znanych podatności (np. SQL Injection, XSS). Nie ujawniaj wrażliwych informacji w logach czy komunikatach błędów. Stosuj najlepsze praktyki bezpieczeństwa dla danej technologii, takie jak parametryzowane zapytania SQL czy sanityzacja danych wejściowych.

## 8. Optymalizuj z rozsądkiem
Pisz kod, który jest efektywny, ale nie kosztem czytelności lub utrzymywalności. Unikaj przedwczesnej optymalizacji. Gdy optymalizujesz, opieraj się na danych (profilowanie) zamiast intuicji. Bądź świadomy złożoności algorytmicznej i wpływu wyborów implementacyjnych na wydajność.

## 9. Dbaj o czytelność i prostotę
Stosuj jasne, opisowe nazwy zmiennych, funkcji i klas. Preferuj prostsze rozwiązania nad skomplikowanymi. Unikaj nadmiernego zagnieżdżania i zbyt wysokiej złożoności cyklomatycznej. Pamiętaj, że kod jest czytany częściej niż pisany.

## 10. Uwzględniaj przyszłą rozbudowę i utrzymanie
Projektuj API, które można rozszerzać bez łamania kompatybilności wstecznej. Unikaj ścisłych zależności między komponentami. Stosuj wzorce projektowe odpowiednie dla danego problemu. Twórz kod tak, jakby ktoś inny miał go rozwijać i utrzymywać przez kolejne lata.`
            }
        />

        <PB/>

        <h2 className="toc">Podsumowanie: jak nakierować AI na dobrą jakość kodu</h2>

        <Txt className="justify">
            Podsumowując, aby nakierować AI na pisanie kodu wysokiej jakości, kluczowe jest stosowanie się do kilku
            zasad. Po pierwsze, należy dostarczać <HL>jasne i konkretne instrukcje</HL>, które precyzują oczekiwany styl
            kodu, konwencje nazewnictwa oraz standardy bezpieczeństwa. Po drugie, warto wykorzystywać <HL>mechanizmy
            konfiguracji</HL> oferowane przez poszczególne narzędzia AI, takie jak pliki konfiguracyjne, ustawienia
            projektu czy preferencje profilu. Po trzecie, nie należy zapominać o <HL>iteracyjnym procesie
            eksperymentowania</HL> z różnymi sformułowaniami promptów, aby znaleźć te, które dają najlepsze rezultaty.
        </Txt>

        <Tips title="Dobre rady" tips={[
            'Używaj konkretnych przykładów kodu jako wzorców dla AI.',
            'Regularnie testuj i weryfikuj generowany kod.',
            'Aktualizuj instrukcje w miarę rozwoju projektu i zmieniających się wymagań.',
            'Monitoruj wydajność i bezpieczeństwo generowanego kodu.',
            'Bądź cierpliwy i eksperymentuj z różnymi podejściami.'
        ]}/>
    </Chapter>
)

export default Content;