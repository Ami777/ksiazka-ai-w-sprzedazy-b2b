import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {Img} from "@/book-elements/elements/Img/Img.tsx";
import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

export const VcsFeaturesPart = () => (
    <Chapter>
        <h3>Śledzenie historii zmian</h3>

        <NumberedList
            items={[
                {
                    title: 'Dlaczego to ważne',
                    description: 'Nawet pracując samemu, łatwo jest stracić orientację w zmianach wprowadzanych w projekcie. Co dokładnie zmieniłem wczoraj? Dlaczego dodałem tę linijkę kodu? A co dopiero, kiedy zmienia coś AI!',
                },
                {
                    title: 'Jak VCS to zapewnia',
                    description: 'VCS rejestruje każdą modyfikację w plikach wraz z komentarzem opisującym, co zostało zmienione i dlaczego. Możesz przeglądać historię zmian, aby zrozumieć ewolucję projektu i to, co było robione w przeszłości.',
                },
                {
                    title: 'Korzyści dla nie-programisty',
                    description: 'Jeśli coś przestanie działać, możesz łatwo zobaczyć, jakie zmiany zostały wprowadzone i co mogło spowodować problem. To jak posiadanie "cofnij" dla całego projektu.',
                },
            ]}
        />

        <center>
            <Img
                src="/commits.png"
                className="w-2/3"
                screen
            />
        </center>

        <PB/>

        <h3>Powrót do poprzednich wersji</h3>

        <NumberedList
            items={[
                {
                    title: 'Dlaczego to ważne',
                    description: 'Czasami wprowadzane zmiany prowadzą do błędów lub niepożądanych rezultatów. Możliwość powrotu do poprzedniej, działającej wersji jest nieoceniona.',
                },
                {
                    title: 'Jak VCS to zapewnia',
                    description: 'VCS przechowuje migawki wszystkich wersji plików. Możesz w dowolnym momencie przywrócić pliki lub cały projekt do wcześniejszego stanu.',
                },
                {
                    title: 'Korzyści dla nie-programisty',
                    description: 'Jeśli AI (albo Ty) coś zepsuje, nie musisz zaczynać od nowa. Możesz po prostu cofnąć się do ostatniej działającej wersji i kontynuować pracę.',
                },
            ]}
        />

        <center>
            <Img
                src="/changes.png"
                className="w-full"
                screen
            />
        </center>

        <PB/>

        <h3>Kopia zapasowa i łatwe odzyskiwanie</h3>

        <NumberedList
            items={[
                {
                    title: 'Dlaczego to ważne',
                    description: 'Awaria dysku, przypadkowe usunięcie pliku czy nawet błąd w kodzie, który powoduje utratę danych, mogą być katastrofalne. VCS działa jako system kopii zapasowych.',
                },
                {
                    title: 'Jak VCS to zapewnia',
                    description: 'Repozytorium VCS (np. na platformie takiej jak GitHub, o której więcej pod spodem) przechowuje kopię całego projektu. Nawet jeśli coś stanie się z Twoim komputerem, możesz odzyskać wszystkie dane z repozytorium.',
                },
                {
                    title: 'Korzyści dla nie-programisty',
                    description: 'Zabezpieczenie przed utratą pracy. Nawet jeśli pojawi się błąd, który uszkodzi pliki, możesz je łatwo odzyskać z repozytorium.',
                },
            ]}
        />

        <PB/>

        <h3>Eksperymentowanie</h3>

        <NumberedList
            items={[
                {
                    title: 'Dlaczego to ważne',
                    description: 'Eksperymentowanie z nowymi funkcjami lub pomysłami jest kluczowe dla rozwoju projektu. Jednak nie chcesz ryzykować uszkodzenia działającej wersji.',
                },
                {
                    title: 'Jak VCS to zapewnia',
                    description: 'VCS umożliwia tworzenie gałęzi (branch). Gałąź to kopia projektu, na której możesz wprowadzać zmiany bez wpływu na główną linię rozwoju (tzw. "master" lub "main" branch).',
                },
                {
                    title: 'Korzyści dla nie-programisty',
                    description: 'Możesz swobodnie eksperymentować z nowymi pomysłami, wiedząc, że zawsze możesz wrócić do stabilnej wersji projektu, jeśli coś pójdzie nie tak.',
                },
            ]}
        />
    </Chapter>
);