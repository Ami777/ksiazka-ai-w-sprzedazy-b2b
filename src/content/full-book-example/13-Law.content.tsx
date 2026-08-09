import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote";
import {Txt} from "@/book-elements/elements/Text/Txt";
import {PB} from "@/book-elements/elements/PB/PB.tsx";
import {CopyrightsPart} from "./parts/law/CopyrightsPart.tsx";
import {CodeUseRightsPart} from "./parts/law/CodeUseRightsPart.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Dodatek: kwestie prawne',
            subtitle: 'Jak nie pójść do więzienia'
        }}
        bookmark={{
            title: 'Prawo',
        }}
        colorSchema={{
            accent: 'black',
            textOnAccent: 'white',
            lightBg: '#efefef',
        }}
    >
        <h2>Kwestie prawne</h2>
        <Txt className="justify">
            Są bardzo ważne! Być może nie wydaje Ci się to najciekawszym rozdziałem tej książki. Wiem, że prawo może
            wydawać się nudne i skomplikowane, ale uwierz mi, w kontekście generowania kodu za pomocą AI czyha tu
            więcej pułapek, niż można by się było spodziewać. Ignorowanie tych kwestii może prowadzić do poważnych
            konsekwencji, takich jak spory prawne, utrata praw do własnego kodu, a nawet problemy finansowe.
        </Txt>
        <Txt className="justify">
            Wyobraź sobie, że tworzysz innowacyjny produkt oparty na kodzie wygenerowanym przez AI, a później okazuje
            się, że nie masz do niego pełnych praw. Albo że nieświadomie naruszasz prawa autorskie osób trzecich,
            używając kodu wygenerowanego przez AI, który bazuje na chronionych materiałach. To tylko niektóre z
            potencjalnych problemów, które mogą się pojawić.
        </Txt>
        <Txt className="justify">
            Dlatego właśnie ten rozdział jest tak istotny. Przygotowałem go, aby pomóc Ci zrozumieć zawiłości prawne
            związane z generowaniem kodu za pomocą AI i uniknąć potencjalnych pułapek.
        </Txt>
        <Txt className="justify">
            Tradycyjnie już, oprócz straszenia Ciebie, podam też praktyczne porady, jak poradzić sobie z tymi wyzwaniami.
            Dowiesz się, na co zwracać uwagę przy wyborze narzędzi AI, jak analizować regulaminy i umowy licencyjne, jak
            chronić swoje prawa i jak minimalizować ryzyko naruszenia praw osób trzecich.
        </Txt>
        <Txt className="justify">
            Po przeczytaniu tego rozdziału będziesz miał solidną wiedzę na temat prawnych aspektów generowania kodu za
            pomocą AI i będziesz mógł korzystać z tych narzędzi w sposób świadomy i bezpieczny. Zatem zapnij pasy i
            przygotuj się na podróż przez świat prawa w kontekście AI!
        </Txt>

        <Sidenote>
            Weź pod uwagę, że kwestie, które tutaj poruszamy, są różne dla każdego kraju. Oprócz tego autor nie jest
            prawnikiem, więc nie są to porady prawne. Po prostu dużo pracuje z prawnikami. Zawsze zachęcam do
            kontaktu z Twoimi prawnikami!
        </Sidenote>

        <CopyrightsPart/>
        <PB/>
        <CodeUseRightsPart/>

    </Chapter>
)

export default Content;