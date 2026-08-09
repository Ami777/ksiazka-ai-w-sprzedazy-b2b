import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt";
import { HL } from "@/book-elements/elements/Highlight/HL";
import {Tips} from "@/book-elements/elements/Tips/Tips.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {Img} from "@/book-elements/elements/Img/Img.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";
import {FullscreenQuote} from "@/book-elements/layout/FullscreenQuote/FullscreenQuote.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Prywatność kodu',
            subtitle: 'Jeżeli chcesz, aby Twój kod był... tylko Twój'
        }}
        bookmark={{
            title: 'Prywatność kodu',
        }}
        colorSchema={{
            accent: '#ff0000',
            textOnAccent: 'white',
            lightBg: '#ffe7e7'
        }}
    >
        <h2>Prywatność kodu</h2>
        <Txt className="justify">
            Jednym z najważniejszych problemów przy wykorzystaniu generatorów AI, ale nawet chatów i asystentów AI, jest domyślne zachowanie wielu tych narzędzi. Domyślnie, <HL>większość rozwiązań czatowych AI uczy się z Twoich danych</HL>! Oznacza to, że wprowadzany kod, zadawane pytania i otrzymywane rozwiązania mogą być przechowywane, analizowane i wykorzystywane do ulepszania modelu AI. Choć może się to wydawać nieszkodliwe — a nawet korzystne — stwarza to poważne ryzyko naruszenia prywatności, zwłaszcza w przypadku pracy z kodem zastrzeżonym lub poufnym.
        </Txt>

        <Tips
            title="Dlaczego to może być ważne?"
            tips={[
                'Możesz pracować z poufnymi informacjami związanymi z umowami, czy chociażby kluczami bezpieczeństwa. Nie życzysz sobie, aby te dane wyciekły. Nawet nie wiesz, jak wiele kluczy API z podpiętymi kartami kredytowymi wyciekło do AI!',
                'Być może tworzysz program lub przeprowadzasz research, który nie chcesz, aby wyciekł. Wyobraź sobie, że tygodniami pracujesz z AI nad aplikacją. Po kilku miesiącach wchodzi Twój konkurent, pyta o taką apkę jak Twoja i niemal od razu dostaje jej kod. Słabo, prawda?',
                'Ograniczają Cię akty prawne. Może to być chociażby RODO, California Consumer Privacy Act (CCPA) lub inne. Jeżeli w Twojej aplikacji znajdują się jakiekolwiek dane związane z użytkownikami, to możesz narazić się na niebezpieczeństwo, gdy wyciekną.',
            ]}
        />

        <Txt className="justify">
            Pozornie nieszkodliwe pytanie "Ulepsz model" często skrywa bardzo realną możliwość wycieku danych. Kiedy zgadzasz się na udostępnienie swoich danych, możesz nieświadomie dzielić się swoją własnością intelektualną, tajemnicami handlowymi i innymi poufnymi informacjami. Może to mieć poważne konsekwencje, od strat w konkurencyjności po odpowiedzialność prawną.
        </Txt>

        <PB/>

        <Tips
            title='Jak przebiega "wyciek"'
            tips={[
                'Piszesz z chatem, używasz niebezpiecznego asystenta lub API LLM. Tworzysz swoją aplikację. Nic się nie dzieje.',
                'Zwykle mija kilka miesięcy, po których firma będąca właścicielem AI postanawia go zaktualizować, wykorzystując do tego również rozmowy wszystkich osób, które tego nie wyłączyły. Nadal nic się nie dzieje.',
                'Po aktualizacji mija dzień, tydzień, a może miesiąc. Ktoś zadaje bardzo podobne pytanie do Twojego. Otrzymuje taki wynik, jak Twój, być może wzbogacony nawet informacjami od Ciebie.'
            ]}
        />

        <FullscreenQuote quote="Privacy isn’t about hiding something. It’s about being able to control what we reveal and to whom." author="Cynthia Dwork" keyword="MIT Technology Review"/>

        <h2 className="toc">Włącz prywatność!</h2>

        <Txt className="justify">
            Zdecydowana większość rozwiązań czatowych ma domyślnie włączoną opcję "uczenia się na naszych danych". Możesz to znaleźć pod różnymi nazwami. Niektóre nawet nazywają się tak pięknie, że ich wyłączenie budzi poczucie winy. <HL>Aby zachować prywatność, musisz wyraźnie zrezygnować z udostępniania danych.</HL>
        </Txt>

        <Sidenote>
            Warto zaznaczyć, że na całe szczęście, zazwyczaj korzystając z API LLM (a więc np. w asystentach AI czy programach, które w całości same piszą kod), nauka modelu AI jest wyłączona. Jednak doczytaj ten rozdział do końca, bo jak sam się przekonasz, <HL>są od tej reguły niechlubne wyjątki i to od naprawdę poważnych firm!</HL>
        </Sidenote>

        <Txt className="justify">
            Na szczęście tę funkcję można zwykle wyłączyć. Każdy dostawca jest inny. Natomiast pokażę Ci, jak to zrobić w ChacieGPT i Perplexity w momencie pisania tej książki. Będę używał angielskiej wersji webowej na komputerze.
        </Txt>

        <h3 className="toc">Prywatny ChatGPT</h3>

        <NumberedList
            items={[
                {
                    title: 'Kliknij na swój avatar i wejdź w ustawienia',
                    description: <center><Img src="/chat-priv-1.png" screen className="w-1/2" /></center>,
                },
                {
                    title: 'Przejdź do zakładki "Kontrolki danych" po lewej',
                    description: <center><Img src="/chat-priv-2.png" screen className="w-1/2" /></center>,
                },
                {
                    title: 'Kliknij na "Ulepszanie modelu dla wszystkich"',
                    description: <center><Img src="/chat-priv-3.png" className="w-2/3" screen /></center>,
                },
                {
                    title: 'Upewnij się, że checkbox po prawej jest odznaczony',
                    description: <center><Img src="/chat-priv-4.png" className="w-2/3" screen /></center>,
                },
            ]}
        />


        <h3 className="toc">Prywatny Perplexity</h3>

        <NumberedList
            items={[
                {
                    title: 'Kliknij na swój avatar i wejdź w ustawienia',
                    description: <center><Img src="/perplexity-priv-1.png" className="w-1/2" screen /></center>,
                },
                {
                    title: 'Znajdź "Retencja danych AI" i upewnij się, że jest wyłączona',
                    description: <center><Img src="/perplexity-priv-2.png" className="w-2/3" screen /></center>,
                },
            ]}
        />

        <PB/>


        <h2 className="toc">Za darmo = płacisz danymi?</h2>

        <Txt className="justify">
            Szczególną ostrożność należy zachować w przypadku bezpłatnych narzędzi. Choć pokusa oszczędności jest silna, platformy te czasem charakteryzują się mniej przejrzystymi zasadami prywatności. Niektóre mogą zastrzegać sobie prawo do wykorzystywania Twojego kodu do celów wykraczających daleko poza ulepszanie modelu.
        </Txt>

        <Txt className="justify">
            Na przykład, podczas gdy DeepSeek zapewnia możliwości korzystania z darmowej wersji, <HL>Twoje dane domyślnie mogą być wykorzystane do trenowania modelu i ciężko cokolwiek z tym zrobić</HL>. Inne platformy, takie jak bezpłatna wersja Gemini (w tym <HL>nawet przez API</HL>), wyraźnie stwierdzają, że Twoje dane mogą być wykorzystywane nie tylko do ulepszania modelu AI, ale także do ulepszania innych produktów Google. Oznacza to, że <HL>Twój kod może być potencjalnie wykorzystywany do udoskonalania wszystkiego, od algorytmów wyszukiwania po strategie reklamowe, bez Twojej wyraźnej zgody lub rekompensaty</HL>. Gemini jest świetnym modelem, ale jeżeli chcesz go wykorzystać, to zdecydowanie <HL>zalecam ostrożność i przejście na płatny plan najszybciej, jak to możliwe</HL>.
        </Txt>

        <Txt className="justify">
            Pozytywnym akcentem są tu takie chaty, jak chociażby ChatGPT czy Perplexity oraz wiele innych, które pozwalają wyłączyć uczenie się na Twoich danych nawet na całkowicie darmowych kontach.
        </Txt>

        <Sidenote>
            Ze względu na charakter i sposób działania LLMów, pamiętaj, że dane, które wyciekną raz, a model się ich nauczy, <HL>mogą być prawie niemożliwe do usunięcia</HL>. Niestety, nie pomoże nawet żadne prawo do zapomnienia. Technicznie rzecz biorąc, bardzo trudne lub niemożliwe jest zlokalizowanie konkretnego miejsca, w którym model "nauczył się" czy "zapamiętał" Twój kod. Dlatego warto zadbać o prywatność od samego początku.
        </Sidenote>

        <h2 className="toc">Najlepsze praktyki ochrony Twojego kodu</h2>


        <NumberedList
            items={[
                {
                    title: 'Czytaj drobny druk',
                    description: 'Dokładnie przestudiuj warunki użytkowania i zasady prywatności każdego narzędzia kodowania AI, z którego korzystasz. Zrozum, w jaki sposób Twoje dane będą przechowywane, przetwarzane i wykorzystywane.',
                },
                {
                    title: 'Zrezygnuj z udostępniania danych',
                    description: 'Jeśli jest taka możliwość, wyłącz udostępnianie danych lub trenowanie modelu przy użyciu Twojego kodu.',
                },
                {
                    title: 'Korzystaj z odpowiednich narzędzi',
                    description: 'Poszukaj platform kodowania AI, które priorytetowo traktują prywatność i oferują opcje wdrażania na miejscu, zapewniając, że Twój kod nigdy nie opuści Twojego bezpiecznego środowiska. Jednym z takich przypadków jest Tabnine, który skupia się na całkowitej prywatności.',
                },
                {
                    title: 'Anonimizuj gdzie to możliwe',
                    description: 'Przed użyciem narzędzia AI, usuń lub zredaguj wszelkie poufne informacje z Twojego kodu.',
                },
            ]}
        />
    </Chapter>
)

export default Content;