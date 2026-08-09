import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Fig} from "@/book-elements/elements/Img/Fig.tsx";
import {Img} from "@/book-elements/elements/Img/Img.tsx";
import {AiAppsSecurityPart} from "./parts/security/AiAppsSecurityPart.tsx";
import {SecurityCheckListPart} from "./parts/security/SecurityCheckListPart";
import {OwaspSecurityPart} from "./parts/security/OwaspSecurityPart";
import {CyberSecTestingPart} from "./parts/security/CyberSecTestingPart.tsx";
import {CommonCyberSecIssuesPart1} from "./parts/security/CommonCyberSecIssuesPart1.tsx";
import {CommonCyberSecIssuesPart2} from "./parts/security/CommonCyberSecIssuesPart2.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Zabezpieczenia',
            subtitle: 'Twój kod nie powinien być dziurawy jak ser szwajcarski!'
        }}
        bookmark={{
            title: 'Zabezpieczenia',
        }}
        colorSchema={{
            accent: '#0000ff',
            textOnAccent: 'white',
            lightBg: '#dfdfff'
        }}
    >
        <h2>Cyber Security</h2>

        <Fig src="/new-vulnerabilities.webp" screen className="w-full">
            Nowych zagrożeń przybywa z każdym rokiem coraz więcej. Źródło: securityintelligence.com.
        </Fig>

        <Txt className="justify">
            To, że ciągle słyszymy o włamach, kradzieżach i hakach nie bierze się znikąd. Ponura prawda jest taka, że
            w większości przypadków zawinił czynnik ludzki. Jeszcze smutniejsza jest taka, że nieważne co zrobisz i tak
            ktoś może zawinić. Najsmutniejsza jest taka, że nawet najlepiej zabezpieczony system i tak może być
            podatny. Nie zwalnia Cię to jednak z odpowiedzialności!
        </Txt>

        <Txt className="justify">
            Oto kilka kluczowych powodów, dla których cyberbezpieczeństwo własnej aplikacji jest absolutnie kluczowe:
        </Txt>

        <PB/>

        <NumberedList
            accentColor='#0000ff'
            items={[
                {
                    title: 'Ochrona danych użytkowników',
                    description: 'Aplikacje często przechowują wrażliwe dane użytkowników (dane osobowe, finansowe, medyczne itp.). Ich wyciek lub nieautoryzowany dostęp może prowadzić do kradzieży tożsamości, oszustw finansowych i innych poważnych konsekwencji dla użytkowników. Zapewnienie bezpieczeństwa tych danych jest podstawowym obowiązkiem.',
                },
                {
                    title: 'Odpowiedzialność prawna',
                    description: 'Naruszenia bezpieczeństwa danych mogą prowadzić do poważnych konsekwencji prawnych, w tym wysokich kar finansowych nakładanych przez organy regulacyjne (np. w ramach RODO/GDPR). Firmy mogą również stanąć w obliczu pozwów cywilnych od poszkodowanych użytkowników.',
                },
                {
                    title: 'Odpowiedzialność finansowa',
                    description: 'Koszty związane z incydentem bezpieczeństwa mogą być ogromne. Obejmują one nie tylko kary i odszkodowania, ale także wydatki na dochodzenie, naprawę systemów, powiadomienie użytkowników, audyty bezpieczeństwa oraz działania PR mające na celu odbudowę reputacji. Przestoje w działaniu aplikacji również generują bezpośrednie straty finansowe.',
                },
                {
                    title: 'Straty wizerunkowe i utrata zaufania',
                    description: 'Informacje o udanym ataku hakerskim lub wycieku danych szybko rozprzestrzeniają się w mediach i wśród użytkowników. Taki incydent może nieodwracalnie zniszczyć reputację firmy i marki. Odbudowa zaufania użytkowników jest procesem długotrwałym, kosztownym i nie zawsze skutecznym. Użytkownicy po prostu przestaną korzystać z aplikacji, której nie ufają.',
                    pb: true,
                },
                {
                    title: 'Ochrona własności intelektualnej',
                    description: 'Aplikacje często zawierają unikalny kod źródłowy, algorytmy czy dane biznesowe stanowiące cenną własność intelektualną firmy. Brak odpowiednich zabezpieczeń może umożliwić konkurencji lub cyberprzestępcom kradzież tych zasobów.',
                },
                {
                    title: 'Zapewnienie ciągłości działania',
                    description: 'Ataki typu DDoS (Distributed Denial of Service) lub inne formy cyberataków mogą zakłócić lub całkowicie uniemożliwić działanie aplikacji, co prowadzi do frustracji użytkowników i strat finansowych. Solidne zabezpieczenia pomagają zapewnić stabilność i dostępność usługi.',
                },
            ]}
        />

        <PB/>

        <h2>Asystenci AI najczęściej nie dbają o Twoje bezpieczeństwo</h2>

        <center>
            <Fig
                screen
                src="/github-unsecure-prompt.avif"
                className="w-2/3"
            >
                Tak wygląda przykładowy prompt, wgrany do GitHub Copilota. Brak tu prośby o bezpieczny kod bez dziur.
                Źródło: trufflesecurity.com.
            </Fig>
        </center>

        <Txt className="justify">
            Warto sobie uzmysłowić, że w narzędziach AI do kodowania <HL>bardzo rzadko dodaje się chociażby do promptu
            prośbę o bezpieczeństwo!</HL> To powoduje, że niestety, ale jesteś zdany sam na siebie. No, już nie sam, bo
            pokażę Ci, jak to poprawić.
        </Txt>

        <PB/>

        <h2>Bezpieczeństwo w kontekście użytkownika</h2>

        <Txt className="justify">
            Najwięksi hakerzy świata zatrudniali się np. jako sprzątaczki i czytali hasła na karteczkach na monitorze.
            Użytkownik jest <HL>najsłabszym ogniwem systemu IT</HL>. Jednak odpowiednie zaprojektowanie systemu może
            temu
            przeciwdziałać!
        </Txt>

        <Txt className="justify">
            Projektując odporny system IT, należy wziąć pod uwagę:
        </Txt>

        <NumberedList items={[
            {
                title: 'Bezpieczne 2FA',
                description: <>Upewnij się, że Twoje <HL>uwierzytelnianie dwuskładnikowe</HL> jest odporne na ataki.</>,
            },
            {
                title: 'Anty CSRF i podobne',
                description: <>Zabezpiecz się przed atakami <HL>Cross-Site Request Forgery</HL>.</>,
            },
            {
                title: 'Informowanie o problemach związanych z phishingiem',
                description: <>Edukuj użytkowników na temat zagrożeń związanych z <HL>phishingiem</HL> (czyli
                    podszywaniem się pod Twoją aplikację).</>,
            },
            {
                title: 'Jasna polityka komunikacji z użytkownikiem',
                description: <>
                    Informuj użytkowników o potencjalnych zagrożeniach i procedurach bezpieczeństwa. Zawsze informuj ich,
                    kiedy i jak wysyłasz powiadomienia i wiadomości, z jakiej korzystasz domeny i jak sprawdzić, że to
                    faktycznie Ty piszesz.
                    <center>
                        <Img screen className="w-2/5" src="/url-verification.png"/>
                    </center>
                </>,
            },
        ]}/>

        <CyberSecTestingPart/>

        <CommonCyberSecIssuesPart1/>

        <CommonCyberSecIssuesPart2/>

        <AiAppsSecurityPart/>

        <SecurityCheckListPart/>

        <OwaspSecurityPart/>

    </Chapter>
)

export default Content;