import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Tweet} from "@/book-elements/elements/Tweet/Tweet";
import {Fig} from "@/book-elements/elements/Img/Fig.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {FullscreenQuote} from "@/book-elements/layout/FullscreenQuote/FullscreenQuote.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote";
import {AutoQr} from "@/book-elements/elements/AutoQr/AutoQr.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

const Content = () => (
    <>
        <Chapter>
            <FullscreenQuote
                quote="Ludzie przeceniają znaczenie rzeczy w krótkim okresie, a nie doceniają ich w długim okresie."
                keyword="Tak myślę o AI"
            />
            <h2 className="fancy bold medium-print-chapter">
                Vibe Coding. Brzmi lekko, prawda?
            </h2>

            {/*AI: Adapt or comment out note below (explaining the use of direct masculine form) if the target language lacks grammatical gender (m/f) or formal/informal address distinctions (T-V distinction). */}

            <Sidenote>
                Pozwolisz Czytelniczko lub Czytelniku, że w książce będę korzystał z bezpośredniej formy męskiej. Ten
                zabieg ma na celu uproszczenie czytania, a nie jest wyrazem braku szacunku.
            </Sidenote>

            <Txt className="justify">
                Masz pomysł na aplikację. Masz wizję. Masz też potężnego sojusznika – sztuczną inteligencję. Wpisujesz
                prompty, rozmawiasz z AI, przechodzisz przez kolejne wersje i... voilà! Aplikacja ożywa na Twoim
                ekranie. Działa dokładnie tak,
                jak chciałeś. To magia, prawda? Witaj w świecie "Vibe Coding" – tworzenia oprogramowania siłą intencji i
                dialogu z AI, często bez napisania linijki kodu w tradycyjny sposób. To <HL>fascynująca ścieżka,
                otwierająca
                drzwi do tworzenia niesamowitych rzeczy</HL> osobom, które do tej pory mogły o tym tylko marzyć. Ale jak
                każda potężna siła, <HL>niesie ze sobą również ryzyko</HL>. Można sobie zrobić kuku. I to całkiem
                poważne.
            </Txt>

            <h3>
                Wiem, że się narobiłeś
            </h3>

            <Txt className="justify">
                Wiem, napracowałeś się. Ty i Twój cyfrowy partner – AI – włożyliście w ten projekt godziny, dni, a może
                nawet tygodnie. Aplikacja śmiga u Ciebie, funkcje działają, interfejs wygląda akceptowalnie (a może
                nawet świetnie). Czujesz ten dreszczyk
                ekscytacji przed pokazaniem swojego dzieła światu. I właśnie w tym momencie zaczyna się prawdziwa
                przygoda... i potencjalne problemy. Bo, <HL>jak szybko się przekonasz, droga od działającej aplikacji na
                Twoim
                komputerze do bezpiecznego, stabilnego i gotowego na użytkowników produktu w sieci jest długa i
                wyboista</HL>.
                Można oczywiście pójść na skróty, zignorować pewne kroki i liczyć na szczęście. Ale to prosta droga do
                wspomnianego "kuku". Spokojnie, właśnie po to jest ta książka. <HL>Przeprowadzę Cię krok po kroku przez
                cały
                proces – od A do Z</HL> – pokazując, jak
                nie {/* AI: Do not change f**k / spie...ć to full word! Leave it censored */} spie...ć startu Twojej
                vibe kodowanej aplikacji.
            </Txt>

            <h3>
                Ta książka powstała właśnie po to, żebyś nie musiał się na tym wszystkim wykładać
            </h3>

            <Txt className="justify">
                Co mnie zainspirowało do jej napisania? Cóż, wystarczy rozejrzeć się po sieci. Widziałem pełne
                entuzjazmu
                posty osób chwalących się swoimi aplikacjami stworzonymi z AI, które chwilę później były bezlitośnie
                atakowane, a autorzy bezradnie rozkładali ręce, nie wiedząc, jak się bronić.
            </Txt>

            <div className="w-3/4 mx-auto">
                <Tweet
                    authorName="leo"
                    date="15 Mar 2025"
                >
                    guys, I'm under attack<br/>
                    ever since I started to share how I built my SaaS using Cursor<br/>
                    random thing are happening, maxed out usage on api keys, people bypassing the subscription, creating
                    random shit on db<br/>
                    as you know, I'm not technical so this is taking me longer that usual to figure out<br/>
                    for now, I will stop sharing what I do publicly on X<br/>
                    there are just some weird ppl out there<br/>
                </Tweet>
            </div>

            <Txt className="justify">
                Czytałem historie ludzi, którzy po miesiącach pracy z AI nad wymarzonym projektem, przez jeden
                niefortunny błąd lub nieprzemyślaną komendę, tracili wszystko.
            </Txt>

            <PB/>

            <div className="w-3/4 mx-auto">
                <Tweet
                    authorName="r/cursor"
                    date="12 Feb 2025"
                >
                    Disclamer, I'm a moron who worked on the same project without thinking about the risk that Cursor
                    could
                    break everything. Yesterday, Cursor (even though I only asked it to feed a view on my UI) destroyed
                    months of development.<br/><br/>

                    My question: How do you back up your projects/versions to ensure that the next action on cursor is
                    reversible? Ops!<br/><br/>

                    Also, I know that while I'm the concern, cursor isn't the only culprit, it's also Claude (while good
                    overall) still has some flaws
                </Tweet>
            </div>

            <Txt className="justify">
                Obserwowałem też, jak ten sam prompt, w zależności od kontekstu czy modelu AI, potrafi wygenerować
                kod pozornie działający, ale dziurawy jak sito, podczas gdy innym razem tworzy coś znacznie
                bezpieczniejszego.
            </Txt>

            <Fig src="/same-prompt-different-security.png" screen>
                Czasem taki sam prompt w różnych miejscach może dać kod bezpieczny lub nie. Źródło:
                trufflesecurity.com.
            </Fig>

            <Txt className="justify">
                Te historie pokazały mi, jak <HL>pilna jest potrzeba wiedzy na temat odpowiedzialnego wdrażania
                aplikacji</HL> tworzonych w ten nowy sposób.
            </Txt>

            <h3>
                Kim jestem, żeby Ci o tym mówić?
            </h3>

            <Txt className="justify">
                Pozwól, że się przedstawię. Nazywam się Jakub i jestem programistą z ponad piętnastoletnim
                doświadczeniem
                zawodowym w tworzeniu oprogramowania. Przeszedłem drogę od prostych skryptów po złożone systemy IT.
                Jednocześnie doskonale rozumiem perspektywę startupowca – sam próbowałem swoich sił w budowaniu firm
                technologicznych, zaczynając już w 2011 roku od popularnego wtedy w Polsce narzędzia dla specjalistów
                SEO, SEOLeniviec.
            </Txt>

            <center>
                <Fig src="/seoleniviec.jpg" className="w-1/2">
                    Ach, cóż to był za interfejs. 2011 to były czasy!
                </Fig>
            </center>

            <Txt className="justify">
                Jestem też zapalonym entuzjastą AI – wykorzystuję ją na co dzień, <HL>wyszkoliłem z jej
                możliwości setki osób i dziesiątki firm, wdrażam ją profesjonalnie w organizacjach w ramach mojej firmy
                AI reveo</HL>, a co tydzień dzielę się najnowszymi wieściami ze świata sztucznej inteligencji w polskim
                streamie "AI News".
            </Txt>

            <PB/>

            <h3>
                Nie jestem devem, który przyszedł Cię skrytykować
            </h3>

            <Txt className="justify">
                Chcę, żebyś wiedział jedno: nie jestem tu, by krytykować Vibe Coding czy zniechęcać Cię do tej metody.
                Wręcz przeciwnie! Uważam, że <HL>AI to potężne narzędzie, które może zdemokratyzować tworzenie
                oprogramowania</HL> i
                uwolnić ogromny potencjał kreatywności. Widzę w promptowaniu kolejny, naturalny etap ewolucji tego, jak
                komunikujemy się z maszynami – od kart dziurkowanych, przez Assembler, języki wysokiego poziomu, aż po
                język
                naturalny. Traktuj mnie jak sprzymierzeńca, doświadczonego przewodnika, który chce pomóc Ci bezpiecznie
                nawigować po nowym terytorium.
            </Txt>

            <Txt className="justify">
                Problem w tym, że ta łatwość tworzenia bywa złudna. Ukrywa złożoność tego, co dzieje się pod spodem.
                Kiedy coś pójdzie nie tak – a wierz mi, pójdzie – możesz stanąć przed błędem, którego kompletnie nie
                rozumiesz. Co gorsza, nieświadomie możesz narazić siebie i swoich przyszłych użytkowników na poważne
                ryzyko:
                <HL>wycieki danych, luki bezpieczeństwa, a nawet kradzieże finansowe</HL>. W tej książce opowiem Ci o
                tych
                zagrożeniach, ale przede wszystkim pokażę, jak im zapobiegać i <HL>jak przygotować Twoją aplikację do
                bezpiecznego startu</HL>.
            </Txt>

            <h3>
                Ta książka to przewodnik - nie Biblia
            </h3>

            <Txt className="justify">
                Pamiętaj jednak – tematy takie jak wdrażanie aplikacji (deployment) czy bezpieczeństwo (security) są
                niezwykle obszerne i skomplikowane. Każdemu z nich można by poświęcić osobną, grubą książkę. Starałem
                się zebrać tutaj esencję, najważniejsze kroki i zasady, które musisz znać, startując z aplikacją
                kodowaną z użyciem AI.
                To solidny fundament, ale nie gwarancja, że Twój projekt będzie absolutnie kuloodporny. Świat
                technologii i
                zagrożeń ciągle się zmienia. Mimo to, wiedza zawarta na tych stronach znacząco zwiększy Twoje szanse na
                sukces i pozwoli uniknąć wielu bolesnych wpadek.
            </Txt>

            <Txt className="justify">
                Gotowy, by zanurzyć się w świat odpowiedzialnego publikowania aplikacji stworzonych z pomocą
                AI? <HL>Zaczynajmy!</HL>
            </Txt>
        </Chapter>
        <Chapter>
            <h2>
                Deklaracja aktualności
            </h2>
            <Txt className="justify">
                Wszystkie dane i informacje w tej książce zostały zweryfikowane z datą wydania. Jednak pomyłki się
                zdarzają. Dlatego wszystkie kody QR podlegają zdalnej aktualizacji przez autora, w razie ich
                deaktualizacji lub pomyłki. Dzięki temu zawartość, którą tu otrzymujesz, będzie świeższa!
            </Txt>
            <h3>
                Darmowe aktualizacje
            </h3>
            <Txt className="justify">
                Jeżeli chcesz ode mnie otrzymać informacje, kiedy pojawi się nowa wiedza lub usługi AI, które wydam -
                zapraszam Cię do dodania swojego adresu do listy mailingowej. Jeżeli książka będzie poprawiana lub
                zostaną wydane drobne aktualizacje - <HL>prześlę Ci je za darmo w formie e-booka.</HL>
            </Txt>
            <center>
                <AutoQr
                    id="mail-list"
                    url="https://docs.google.com/forms/d/e/1FAIpQLSeKgov5qOf9q0MLWCMNpMLI0iksTmrYOD6WS-XVtRvUCeOyUA/viewform?usp=dialog"
                    className="w-1/4"
                />
            </center>
        </Chapter>
    </>
)

export default Content;
