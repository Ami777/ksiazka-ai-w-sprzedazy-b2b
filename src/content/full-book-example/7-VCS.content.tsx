import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt";
import {FullscreenColor} from "@/book-elements/layout/FullscreenColor/FullscreenColor.tsx";
import {Tweet} from "@/book-elements/elements/Tweet/Tweet.tsx";
import {unavatarUrl} from "@/utils/unavatar-url.ts";
import {HL} from "@/book-elements/elements/Highlight/HL";
import {VcsFeaturesPart} from "./parts/vcs/VcsFeaturesPart.tsx";
import {GitHubPart} from "./parts/vcs/GitHubPart.tsx";
import {GitUsagePart} from "./parts/vcs/GitUsagePart.tsx";
import {AiCrPart} from "./parts/vcs/AiCrPart.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Backup i kontrola wersji',
            subtitle: 'Gdzie bezpiecznie trzymać swój kod'
        }}
        bookmark={{
            title: 'VCS',
        }}
        colorSchema={{
            accent: '#ffff0d',
            textOnAccent: 'black',
            lightBg: '#ffffe3',
            accentTextOverride: '#717107',
        }}
    >
        <h2>System kontroli wersji (VCS)</h2>
        <Txt className="justify">
            System kontroli wersji (VCS) to narzędzie, które <HL>pomaga w zarządzaniu zmianami w plikach w czasie</HL>.
            Śledzi modyfikacje w kodzie, dokumentach i innych zasobach cyfrowych, umożliwiając powrót do poprzednich
            wersji, porównywanie zmian i efektywną współpracę. VCS rejestruje historię zmian, umożliwiając zrozumienie,
            kto wprowadził konkretne modyfikacje, kiedy zostały one wprowadzone i dlaczego. <HL>Działa jak wszechstronna
            maszyna czasu dla projektów</HL>, zachowując każdą wersję i ułatwiając zorganizowany rozwój.
        </Txt>
        <Txt className="justify">
            Podstawowa funkcjonalność VCS polega na tworzeniu "migawek" plików i katalogów na różnych etapach rozwoju.
            Każda migawka reprezentuje konkretną wersję projektu, a VCS przechowuje metadane dotyczące tych wersji,
            takie jak autor, znacznik czasu i wiadomość. Ta historyczna ewidencja jest kluczowa dla debugowania, audytu
            i zrozumienia ewolucji projektu. Zapewniając scentralizowane repozytorium dla wszystkich zmian, VCS
            umożliwia wielu programistom jednoczesną pracę nad tym samym kodem źródłowym, bez wzajemnego nadpisywania
            swojej pracy.
        </Txt>
        <Txt className="justify">
            Korzystanie z VCS oferuje kilka korzyści. Po pierwsze, zapewnia zabezpieczenie, umożliwiając użytkownikom
            powrót do poprzednich wersji, jeśli coś pójdzie nie tak. Po drugie, ułatwia eksperymentowanie, pozwalając na
            tworzenie tzw. gałęzi w celu eksploracji nowych funkcji lub poprawek błędów, bez wpływu na główną bazę kodu.
            Wreszcie poprawia przejrzystość i odpowiedzialność, śledząc każdą zmianę wprowadzoną w projekcie, wraz z
            autorem i powodem zmiany. To przydaje się, gdy Twój startup rośnie, a nad kodem zaczyna pracować więcej osób.
            Na kolejnych stronach znajdziesz listę najważniejszych zalet.
        </Txt>

        <FullscreenColor color="#555555" className="">
            <div className="full-background-padding flex justify-center items-center h-full">
                <Tweet
                    authorName="kitze"
                    authorHandle="thekitze"
                    authorAvatar={unavatarUrl('x', 'thekitze')}
                    date="18 Mar 2025"
                >
                    they should invent a tool where vibe code can be stored in the cloud so from time to time you do
                    a "checkin" of your code and you can always revert to it and go to a previous version <br/><br/>
                    like a ... hub for code
                </Tweet>
            </div>
        </FullscreenColor>

        <VcsFeaturesPart/>

        <Txt className="justify">
            Dla kogoś, kto dopiero zaczyna przygodę z kodowaniem i pracuje samodzielnie, VCS jest jak osobisty asystent,
            który dba o bezpieczeństwo i porządek w projekcie. Pozwala na cofanie błędów, odzyskiwanie utraconych danych
            i eksperymentowanie bez ryzyka. To narzędzie, które warto opanować od samego początku, aby uniknąć
            frustracji i straty czasu w przyszłości.
        </Txt>

        <Txt className="justify">
            Aktualnym standardem branży jest technologia o nazwie <HL>Git</HL>. Zdecydowana większość firm, które
            przechowuje swój kod, korzysta właśnie z niego. Dlatego, chociaż warto wiedzieć, że Git to VCS, to coraz
            częściej spotkasz się po prostu z nazwą "Git" jako synonimem przechowywania kodu.
        </Txt>

        <GitHubPart/>

        <GitUsagePart/>

        <AiCrPart/>
    </Chapter>
)

export default Content;
