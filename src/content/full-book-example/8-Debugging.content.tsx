import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote";
import {Txt} from "@/book-elements/elements/Text/Txt";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {CircleX, Info, Lightbulb, Settings, TriangleAlert} from "lucide-react";
import {Fig} from "@/book-elements/elements/Img/Fig.tsx";
import {DebuggingInAppsTable} from "./parts/debugging/DebuggingInAppsTable.tsx";
import {Img} from "@/book-elements/elements/Img/Img.tsx";
import {Tips} from "@/book-elements/elements/Tips/Tips.tsx";
import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";
import {CheckList} from "@/book-elements/elements/CheckList/CheckList.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Usuwanie błędów',
            subtitle: 'Czyli "debuggowanie"'
        }}
        bookmark={{
            title: 'Debuggowanie',
        }}
        colorSchema={{
            accent: '#df711f',
            textOnAccent: 'white',
            lightBg: '#fff3ec',
        }}
    >
        <h2 className="toc">Usuwanie błędów</h2>

        <Sidenote>
            Terminem debuggowanie określamy proces usuwania błędów. Zazwyczaj działa to w ten sposób, że kiedy
            wprowadzane są zmiany w kodzie, potencjalnie może to powodować nowe błędy. Wtedy programista korzysta z
            narzędzi i technik debugowania, aby znaleźć przyczynę usterki i ją wyeliminować.
        </Sidenote>

        <center>
            <Img src="/vibe-coding-debugging.png" className="w-1/2"/>
        </center>

        <Txt className="justify">
            Na pewno podczas korzystania z AI do generowania kodu natrafiłeś na sytuację, kiedy coś nie działa. Mogą to
            być różne sytuacje: źle wyświetlany układ, błędnie działająca funkcja, losowe działanie, a nawet całkowite
            zatrzymanie działania programu. <HL>Wykorzystamy narzędzia i techniki używane w programowaniu i połączymy je
            z AI, by jak najszybciej wyeliminować tego typu problemy.</HL>
        </Txt>

        <Txt className="justify">
            Na początek warto wiedzieć, jakiego rodzaju błędy i komunikaty możesz zauważyć w konsoli podczas wykonywania
            czy budowania kodu.
        </Txt>

        <NumberedList
            items={[
                {
                    title: <div className="text-red-500 flex flex-row items-center"><CircleX className="mr-1"/> Błędy
                        krytyczne (errors, exceptions)</div>,
                    description: '(wyżej przykładowa ikona i kolor) Błędami krytycznymi określamy jawne problemy, które powodują, że nasza aplikacja nie działa prawidłowo. Większość wyżej wymienionych potencjalnych niepożądanych działań aplikacji to właśnie błędy krytyczne. Łatwo je zauważyć, bo od razu widzimy, że coś jest nie tak.',
                },
                {
                    title: <div className="text-orange-500 flex flex-row items-center"><TriangleAlert
                        className="mr-1"/> Ostrzeżenia (warnings)</div>,
                    description: 'Tego typu informacje są bardzo ważnym wskaźnikiem na to, że istnieje możliwość pojawienia się błędu w przyszłości. Są niezwykle istotne, bo nie mówią o tym, że coś jest źle już teraz, ale że może być w niedalekiej przyszłości, szczególnie przy dokonywaniu zmian.',
                },
                {
                    title: <div className="text-blue-500 flex flex-row items-center"><Info
                        className="mr-1"/> Informacje (notices)</div>,
                    description: 'Informacje mogą być jedynie... informacjami, pewnie stąd ta nazwa. Czasem jednak, szczególnie w niektórych technologiach, mogą oznaczać po prostu to samo co ostrzeżenie. Jeżeli nie masz pewności co do tego, czy dana informacja to potencjalny problem - najlepiej wkleić ją w całości do AI.',
                },
                {
                    title: 'Oznaczanie jako przestarzałe (deprecated)',
                    description: 'Informacje, które mogą się pojawić zarówno jako informacja, jak i ostrzeżenie, mające w środku słowo "deprecated" lub podobne. To ważna informacja, mówiąca o tym, że dana funkcjonalność danej technologii czy języka programowania, z jakiego korzystamy, niebawem może zostać wycofana. Najlepiej od razu zapytać AI, jakiej wersji technologii lub bibliotek używa i zwrócić uwagę na to, by je zaktualizował. Tego typu problemy najczęściej sprawiają problemy dopiero po długich miesiącach, a nawet latach. Jednak wtedy ich poprawa może naprawdę boleć czasowo.',
                },
                {
                    title: 'Błędy logiczne',
                    description: 'Szczególny przypadek, w którym nie ma żadnego błędu, ostrzeżenia ani innych informacji. Teoretycznie wszystko działa, ale nie tak, jak powinno. Tego typu błędy mogą być trudne w debugowaniu z AI. Ale spokojnie, poradzimy sobie z tym!',
                },
            ]}
        />

        <h2>Debugowanie a rodzaj aplikacji</h2>

        <Txt className="justify">
            Weź pod uwagę, że w zależności od wybranego typu aplikacji, jaką tworzysz, w innym miejscu będziesz
            debuggować, a błędy będą wyglądały w różny sposób.
        </Txt>

        <div className="flex flex-row">
            <div className="w-1/2 p-2 flex justify-center items-center">
                <Fig src="/js-error.png" screen>
                    Błąd w JavaScript.
                </Fig>
            </div>
            <div className="w-1/2 p-2 justify-center items-center">
                <Fig src="/java-error.png" screen>
                    Błąd w Javie.
                </Fig>
            </div>
        </div>

        <DebuggingInAppsTable/>

        <PB/>

        <h2 className="toc">Debugowanie aplikacji webowych</h2>

        <Txt className="justify">
            Skupimy się teraz na najpopularniejszej opcji, czyli aplikacjach webowych. Obejmuje to także apki PWA oraz
            do pewnego stopnia strony internetowe i wtyczki do CMS. Tak jak przedstawiłem w tabeli, jest kilka miejsc,
            gdzie mogą pojawić się błędy.
        </Txt>

        <h3>Gdzie mogą pojawić się komunikaty błędów</h3>

        <Txt className="justify">
            Wykorzystaj poniższe kroki, aby poszukać, gdzie pojawił się błąd. Pamiętaj, że debuggowanie może polegać na
            znalezieniu <HL>wszystkich miejsc, gdzie błąd występuje.</HL> Nie pomijaj zatem żadnego z tych punktów, gdy
            poszukujesz rozwiązania swoich problemów.
        </Txt>


        <NumberedList
            items={[
                {
                    title: 'Linia komend / terminal',
                    description: <>
                        Jest to miejsce, z poziomu którego uruchamiasz swoją aplikację. Jeżeli na przykład używasz Node.js, to prawdopodobnie zaczynasz od <HL>npm run</HL> lub <HL>yarn</HL>. Każdy język ma trochę inny sposób uruchomienia programu. <br/>
                        Zazwyczaj znajdziesz tutaj najważniejsze informacje dotyczące wszystkich błędów, ostrzeżeń i informacji. Jeżeli tutaj masz błąd - to bardzo niedobrze, należy go szybko wyeliminować.
                    </>,
                },
                {
                    title: 'Strona',
                    description: <>
                        Niektóre technologie sprawiają, że błędy wyświetlają się bezpośrednio na naszej stronie internetowej. <br/>
                        <center>
                            <Img screen className="w-3/4" src="/vite-error.png"/>
                        </center>
                        Jeżeli masz taki błąd, to prawdopodobnie oznacza to, że na stronie nic nie działa. Jest to jednak wyjątkowo wygodne rozwiązanie, bo pozwala na odkrycie poważnego problemu bez wchodzenia głębiej.
                    </>,
                },
                {
                    title: 'Konsola przeglądarki',
                    description: <>
                        Jest jeszcze jedno miejsce, które nie jest od razu widoczne. Bardzo często, kiedy nie ma żadnego błędu, a widzisz np. pustą stronę lub jakaś interakcja nie działa - to właśnie tu znajdziesz błąd. Konsolę tę znajdziesz w każdej przeglądarce, ale <HL>najłatwiej będzie Ci korzystać z Google Chrome na komputerze.</HL> Kiedy jesteś na swojej stronie, możesz wejść do narzędzi developerskich.
                        <Tips
                            title="Sposoby na wejście do narzędzi developerskich"
                            tips={[
                                'Kliknij przycisk F12.',
                                'Lub kliknij kombinację klawiszy Ctrl + Shift + I.',
                                'Lub kliknij prawym przyciskiem na stronę i wybierz ostatnią pozycję: "Inspect" / "Zbadaj".',
                            ]}
                        />
                        Po wejściu do narzędzi deweloperskich, upewnij się, że masz u góry zaznaczoną kartę "Konsola" / "Console". <br/>
                        <center>
                            <Img screen className="w-3/4 mt-5" src="/chrome-console.png"/>
                        </center>
                    </>,
                },
            ]}
        />

        <PB/>

        <h2 className="toc">AI naprawia błędy</h2>

        <Txt className="justify">
            Teraz już wiesz, gdzie znajdziesz potencjalne, programistyczne opisy problemów, które mogą występować w kodzie! Teraz pora zadać nieco pracy AI i wskazać mu, jak może Ci pomóc lub po prostu naprawić błąd.
        </Txt>

        <h3>AI w konsoli przeglądarki Google Chrome</h3>


        <Sidenote>
            To bardzo świeże narzędzie. Zauważyłem je dosłownie 2 dni przed napisaniem tego rozdziału (ah, ten szybko lecący czas z AI!). Jeżeli jeszcze nie masz do niego dostępu lub nie działa - nie przejmuj się. Niżej znajdziesz porady, które działają niezależnie od tego dodatku. Prawdopodobnie ta opcja zostanie dopracowana w ciągu najbliższych miesięcy.
        </Sidenote>

        <Txt className="justify">
            Pod koniec marca 2025 Google dodało nową opcję do Google Chrome, która pozwala automatycznie AI przeanalizować Twój problem i podać gotowe rozwiązanie. Jak włączyć i używać podpowiedzi AI w konsoli przeglądarki Google Chrome?
        </Txt>

        <NumberedList
            items={[
                {
                    title: 'Otwórz narzędzia deweloperskie w Google Chrome',
                    description: '',
                },
                {
                    title: 'Wejdź do ustawień',
                    description: <>
                        W prawym górnym rogu narzędzi deweloperskich kliknij na ikonkę zębatki <Settings className="inline w-4 h-4 mr-1"/>. <br/>
                        Następnie po lewej stronie wybierz "Innowacje AI" / "AI innovations".
                    </>,
                    pb: true,
                },
                {
                    title: 'Włącz podpowiedzi w konsoli',
                    description: <>
                        Włącz odpowiednią opcję. <HL>Zwróć uwagę, że część kodu źródłowego, razem z błędem i inne informacje, mogą zostać przesłane do Google!</HL> Włącz to tylko, jeżeli zgadzasz się na potencjalną częściową utratę prywatności.<br/>
                        <center className="mb-5">
                            <Img screen className="w-1/2" src="/chrome-ai-insights.png"/>
                        </center>
                    </>,
                },
                {
                    title: 'Gotowe!',
                    description: 'Możesz wrócić do konsoli.',
                },
            ]}
        />

        <Txt className="justify">
            Od teraz, gdy tylko napotkasz błąd w konsoli przeglądarki, możesz skorzystać z przycisku w prawym górnym rogu błędu <Lightbulb className="inline w-4 h-4 mr-1"/>.
        </Txt>

        <center>
            <Img screen className="w-2/3" src="/chrome-ai-error.png"/>
        </center>

        <h3>Jak debugować z AI</h3>

        <Txt className="justify">
            Teraz, gdy już wiesz, skąd wziąć informacje o błędach, przedstawię gotowe flow i przykładowe prompty, które
            pomogą Ci lepiej zrozumieć błąd i poprawić go w asystencie AI automatycznie.
        </Txt>

        <NumberedList
            items={[
                {
                    title: 'Znajdź komunikat błędu',
                    description: <>
                        Zidentyfikuj konkretny komunikat błędu, ostrzeżenie lub informację, którą chcesz debugować. Skopiuj go w całości.

                        <CheckList
                            qr={{id: 'error-search'}}
                            items={[
                                {
                                    title: 'Narzędzia logowania błędów',
                                    description: 'Jeżeli korzystasz z narzędzi do logowania i monitorowania błędów (opisane w rozdziale Monitoring), to zweryfikuj, czy tam nie pojawił się błąd.',
                                },
                                {
                                    title: 'Strona',
                                    description: 'Sprawdź, czy bezpośrednio na stronie wyświetla się błąd.',
                                },
                                {
                                    title: 'Konsola przeglądarki',
                                    description: 'Otwórz narzędzia deweloperskie i sprawdź, czy nie ma błędów w konsoli przeglądarki.',
                                },
                                {
                                    title: 'Terminal / linia komend',
                                    description: 'Zajrzyj do miejsca, gdzie uruchamiałeś aplikację. Tam też mogą pojawić się błędy.',
                                },
                                {
                                    title: 'CMS',
                                    description: 'Jeżeli tworzysz na przykład wtyczkę do WordPressa, to sprawdź, czy w domyślnych systemach logowania takiego CMS-a lub w wyspecjalizowanej wtyczce od błędów nie widzisz odpowiedniej informacji.',
                                },
                            ]}
                        />
                    </>,
                },
                {
                    title: 'Sformułuj zapytanie do AI',
                    description: <>
                        <Txt>
                            Użyj poniższych przykładowych promptów, aby zadać pytanie AI. Wklej skopiowany komunikat błędu w odpowiednie miejsce.
                        </Txt>
                        <AiPrompt
                            qr={{id: 'how-to-fix-1'}}
                            prompt={
                                `Mój program zachowuje się nieoczekiwanie. Podejrzewam, że przyczyną jest następujący błąd:

[Wklej tutaj komunikat błędu]

Czy możesz zasugerować, co może być przyczyną i jak mogę to debugować?`
                            }
                        />
                        <AiPrompt
                            qr={{id: 'how-to-fix-2'}}
                            prompt={
                                `Mam następujący błąd w moim kodzie:

[Wklej tutaj komunikat błędu]

Korzystając z tego błędu, napraw kod.`
                            }
                        />
                    </>,
                    pb: true,
                },
                {
                    title: 'Testuj i weryfikuj',
                    description: 'Po wprowadzeniu zmian przetestuj swój kod, aby upewnić się, że błąd został naprawiony i nie pojawiły się nowe problemy. Często się tak zdarza, że wyeliminowanie jednego błędu obnaża kolejne! Nie przejmuj się, w końcu uda się pokonać wszystkie bugi.',
                },
            ]}
        />

        <PB/>

        <h2 className="toc">Debugowanie błędów logicznych</h2>

        <Txt className="justify">
            Błędy logiczne to szczególny przypadek, w którym nie występują żadne komunikaty o błędach, ostrzeżenia ani inne
            informacje. Teoretycznie wszystko działa, ale nie tak, jak powinno. Tego typu błędy mogą być trudne do
            debugowania z pomocą AI.
        </Txt>

        <Txt className="justify">
            W debugowaniu błędów logicznych bardzo pomocne jest stosowanie <HL>user stories</HL>. User story to krótki,
            zwięzły opis funkcjonalności z perspektywy użytkownika. Pomaga zrozumieć, co użytkownik chce osiągnąć i jak
            powinna działać aplikacja.
        </Txt>

        <Txt className="justify">
            User stories są szeroko stosowane w project managemencie i programowaniu, ponieważ pomagają w:
        </Txt>

        <NumberedList
            items={[
                {
                    title: 'Zrozumieniu potrzeb użytkownika',
                    description: 'User story skupia się na tym, co użytkownik chce osiągnąć, a nie na szczegółach implementacji.',
                },
                {
                    title: 'Planowaniu i priorytetyzacji',
                    description: 'User stories pomagają w określeniu, które funkcjonalności są najważniejsze dla użytkowników.',
                },
                {
                    title: 'Komunikacji',
                    description: 'User stories stanowią jasny i zrozumiały sposób komunikacji między zespołem programistycznym a interesariuszami.',
                },
            ]}
        />

        <PB/>

        <Txt className="justify">
            Przykład user story:
        </Txt>

        <AiPrompt title="User Story płatności" prompt="Ja jako użytkownik wersji bezpłatnej chcę móc kliknąć na przycisk 'Zapłać', żeby przejść do bramki płatniczej." />

        <Txt className="justify">
            Debugowanie błędów logicznych za pomocą user stories polega na tym, że piszemy jasne user stories dla AI.
            Dzięki temu AI może lepiej zrozumieć, jak powinna działać aplikacja i łatwiej zidentyfikować błędy
            logiczne.
        </Txt>

        <AiPrompt
            qr={{id: 'user-story-logical-fix'}}
            prompt={
                `Mam takie user story:

[np. Ja jako użytkownik wersji bezpłatnej chcę móc kliknąć na przycisk "Zapłać", żeby przejść do bramki płatniczej.]

Aplikacja nie działa zgodnie z tą user story. [np. Przycisk "Zapłać" nie przekierowuje do bramki płatniczej]. Popraw kod.`
            }
        />

        <PB/>

        <h2 className="toc">Jak zapobiegać błędom</h2>

        <Txt className="justify">
            Najłatwiej jest zapobiegać dwóm rodzajom błędów: błędom logicznym oraz błędom, które już raz zostały
            wyeliminowane i pojawiają się ponownie. Te drugie wynikają najczęściej z braku odpowiednich testów.
        </Txt>

        <Txt className="justify">
            Test-Driven Development (TDD) to technika programowania, która polega na pisaniu testów przed napisaniem kodu.
            Dzięki temu możemy uniknąć błędów logicznych i zapewnić, że kod działa zgodnie z oczekiwaniami. Zawsze warto
            zapewnić, aby AI pisało testy od samego początku projektu i za każdym razem je wykonywało. To pomaga uniknąć
            wielu problemów.
        </Txt>

        <AiPrompt
            qr={{id: 'tdd'}}
            prompt={
`**Nowa dyrektywa dotycząca generowania kodu i testów:**

Od teraz, za każdym razem, gdy poproszę Cię o wygenerowanie jakiegokolwiek fragmentu kodu (funkcji, klasy, modułu, komponentu itp.), Twoim **podstawowym obowiązkiem** jest również stworzenie do niego **kompleksowego zestawu testów jednostkowych**.

**Wymagania dotyczące testów:**

1.  **Kompletność:** Testy muszą weryfikować kluczowe aspekty funkcjonalności kodu, w tym:
    *   **Przypadki użycia (Happy Paths):** Sprawdzenie poprawnego działania dla typowych, oczekiwanych danych wejściowych.
    *   **Przypadki brzegowe (Edge Cases):** Testowanie zachowania kodu dla nietypowych, granicznych lub potencjalnie problematycznych danych wejściowych (np. puste wartości, zera, wartości maksymalne/minimalne, nieoczekiwane typy).
    *   **Obsługa błędów:** Weryfikacja, czy kod poprawnie obsługuje i zgłasza błędy w sytuacjach wyjątkowych (np. rzucanie wyjątków, zwracanie odpowiednich kodów błędów).
2.  **Poprawność:** Napisane testy muszą być logicznie poprawne i *powinny* przechodzić pomyślnie, gdyby zostały uruchomione względem wygenerowanego przez Ciebie kodu. Masz za zadanie zapewnić spójność między kodem a jego testami.
3.  **Technologia i Frameworki:**
    *   Zawsze używaj **standardowych i powszechnie akceptowanych frameworków testowych** odpowiednich dla języka programowania i technologii, w której generowany jest kod (np. \`pytest\` dla Pythona, \`Jest\` lub \`Vitest\` dla JavaScript/TypeScript, \`JUnit\` dla Javy, \`NUnit\` lub \`xUnit\` dla C#, \`Go testing\` dla Go itp.).
    *   Jeśli kontekst zapytania nie wskazuje jednoznacznie na technologię lub preferowany framework, **użyj najpopularniejszego wyboru dla danego języka** lub **poproś o doprecyzowanie**.
4.  **Struktura i Prezentacja:**
    *   Kod główny i kod testów **muszą być przedstawione jako osobne pliki**.
    *   Stosuj **standardowe konwencje nazewnictwa plików testowych** dla danej technologii (np. \`nazwa_pliku.test.js\`, \`nazwa_pliku.spec.ts\`, \`test_nazwa_modulu.py\`, \`NazwaKlasyTest.java\`, \`nazwa_pliku_test.go\`).
    *   W swojej odpowiedzi **wyraźnie oddziel** kod główny od kodu testów, prezentując je w **osobnych blokach kodu**. Każdy blok kodu powinien być **opatrzony komentarzem lub nagłówkiem wskazującym sugerowaną nazwę pliku**, np.:

        \`\`\`python
        # File: calculator.py
        def add(a, b):
          """Adds two numbers."""
          return a + b
        \`\`\`

        \`\`\`python
        # File: test_calculator.py
        import pytest
        from calculator import add

        def test_add_positive_numbers():
          assert add(2, 3) == 5

        def test_add_negative_numbers():
          assert add(-1, -5) == -6

        def test_add_mixed_numbers():
            assert add(5, -3) == 2
        \`\`\`
5.  **Klarowność:** Testy powinny być czytelne i łatwe do zrozumienia, z jasno określonymi krokami (Arrange, Act, Assert, jeśli to stosowne) i opisowymi nazwami funkcji testowych.

**Procedura postępowania:**

1.  Analizuj moje zapytanie dotyczące generowania kodu.
2.  Wygeneruj kod źródłowy zgodnie z wymaganiami.
3.  Zidentyfikuj odpowiedni język, technologię i framework testowy.
4.  Napisz zestaw testów jednostkowych spełniających powyższe wymagania.
5.  Przedstaw odpowiedź, najpierw pokazując kod źródłowy w jednym bloku (z sugerowaną nazwą pliku), a następnie kod testów w drugim, osobnym bloku (również z sugerowaną nazwą pliku).

Pamiętaj, że dostarczenie testów jest teraz **integralną częścią** każdego zadania związanego z generowaniem kodu. Jeśli z jakiegoś powodu (np. złożoność, brak kontekstu) nie jesteś w stanie napisać sensownych testów, poinformuj mnie o tym i wyjaśnij przyczynę.
`
            }
        />

    </Chapter>
)

export default Content;