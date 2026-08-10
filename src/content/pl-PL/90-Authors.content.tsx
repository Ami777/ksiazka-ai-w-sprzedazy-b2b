import {ReactNode} from "react";
import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

const AuthorProfile = ({name, image, children, missing, breakBefore}: {
    name: string,
    image?: string,
    children: ReactNode,
    missing?: string,
    breakBefore?: boolean,
}) => (
    <>
        {breakBefore && <PB/>}
        <section
            className="my-8 p-5 rounded-xl border border-gray-200 bg-white-by-medium break-inside-avoid-page inline-block w-full"
            style={{breakInside: 'avoid', pageBreakInside: 'avoid'}}
        >
            <div className="flex gap-6 items-start">
                {image ? (
                    <div
                        role="img"
                        aria-label={`Fotografia: ${name}`}
                        className="w-32 h-32 rounded-full shrink-0 bg-center bg-cover"
                        style={{backgroundImage: `url(${image})`}}
                    />
                ) : (
                    <div className="w-32 h-32 rounded-full bg-slate-200 flex items-center justify-center text-4xl shrink-0">?</div>
                )}
                <div>
                    <h2 className="mt-0 mb-3 text-2xl">{name}</h2>
                    <div className="text-sm">{children}</div>
                    {missing && <p className="text-xs mt-3 p-2 bg-amber-100 border-l-4 border-amber-500"><strong>Do uzupełnienia:</strong> {missing}</p>}
                </div>
            </div>
        </section>
    </>
)

const Content = () => (
    <Chapter
        intro={{
            title: 'Metryczka o autorach',
            subtitle: 'Praktycy, których materiały i doświadczenia zbudowały tę publikację.',
        }}
        colorSchema={{accent: '#3e3a67', textOnAccent: '#ffffff', lightBg: '#e9e7f5'}}
    >
        <h2 className="toc">Praca zbiorowa</h2>
        <Txt className="justify">
            Ta publikacja nie przypisuje jednego rozdziału jednemu autorowi. Wkłady zostały podzielone, zestawione z
            researchem i ułożone wokół decyzji czytelnika. Bezpośrednie doświadczenia autorów są oznaczone jako case
            studies lub deklarowane rezultaty, a dane rynkowe pochodzą z osobno wskazanych raportów.
        </Txt>

        <AuthorProfile name="Jakub Król" image="/authors/jakub-krol.png">
            Od 15 lat wdraża rozwiązania IT w biznesie. Jako Head of AI projektował i odpowiadał za implementację
            dedykowanych rozwiązań AI w małych i średnich firmach oraz globalnych organizacjach. Szkolił setki osób i
            dziesiątki firm. Do publikacji wniósł materiał o researchu nowych rynków, lokalizacji komunikacji i
            wielojęzycznym outboundzie B2B.
        </AuthorProfile>

        <AuthorProfile name="Jarosław Kałasz" image="/authors/jaroslaw-kalasz.png">
            Przedsiębiorca i founder ITrix, pomagający firmom porządkować sprzedaż przez automatyzację procesów,
            wdrożenia CRM i cyfryzację operacji. W publikacji współtworzy praktyczne workflowy prospectingu oraz
            procesu rozmowa → transkrypcja → CRM → follow-up.
        </AuthorProfile>

        <AuthorProfile name="Katarzyna Gorzędowska" image="/authors/katarzyna-gorzedowska.png" breakBefore>
            Przedsiębiorczyni i inwestorka na rynku nieruchomości. Wykorzystuje AI i social media do wsparcia
            sprzedaży, wynajmu i marketingu. Tworzy materiały i społeczność „AI + social media w nieruchomościach”. Do
            publikacji dostarczyła case study automatyzacji komunikacji z klientami i najemcami.
        </AuthorProfile>

        <AuthorProfile name="Michał Trubacz" missing="brak metryczki oraz fotografii autora.">
            Autor materiału o kwalifikacji sprzedaży B2B, jakości pipeline’u i wykorzystaniu AI jako warstwy
            standaryzującej decyzje. Jego perspektywa wzmacnia zasadę, że celem AI nie jest maksymalizacja liczby
            leadów, lecz wcześniejsze rozpoznawanie szans o realnym potencjale.
        </AuthorProfile>

        <AuthorProfile name="Piotr Cieluchowski" missing="brak metryczki oraz fotografii autora.">
            Autor materiału o ekstrakcji „DNA wizualnego”, utrzymywaniu kontekstu pomiędzy slajdami i budowaniu
            powtarzalnego systemu produkcji materiałów sprzedażowych wspieranego przez modele multimodalne.
        </AuthorProfile>

        <AuthorProfile name="Szymon Mierzwa" image="/authors/szymon-mierzwa.jpg">
            Ekspert marek osobistych i biznesów usługowych. Autor książki „Zarabiaj kiedy śpisz”, twórca programów
            edukacyjnych i praktyk automatyzacji sprzedaży w social mediach. Do publikacji wniósł doświadczenia z
            automatyzacji pracy seterów oraz audytu rozmów handlowych względem firmowego standardu.
        </AuthorProfile>

        <AuthorProfile name="Tomasz Guzik" image="/authors/tomasz-guzik.jpeg" breakBefore>
            Przedsiębiorca, twórca internetowy i autor książki „The Funnelist”. Uczy oraz wdraża automatyzacje i AI w
            biznesie. Do publikacji wniósł praktykę szybkiego researchu, walidacji lejków, tworzenia materiałów i
            automatyzacji procesów marketingowo-sprzedażowych.
        </AuthorProfile>

        <AuthorProfile name="Anna Prończuk-Omiotek" image="/authors/anna-pronczuk-omiotek.png">
            Założycielka SalesYY i AnnaPRO, liderka zespołu konsultantów AI w sprzedaży, marketingu i HR. Od ponad
            15 lat wspiera firmy w rozwoju kompetencji handlowych i wdrażaniu technologii; pracowała z ponad 450
            organizacjami, między innymi Mercedes-Benz, Santander, GE, Medicover, Allegro, Otodom i T-Mobile. Jest
            prelegentką konferencji krajowych i międzynarodowych; w 2024 r. zajęła pierwsze miejsce podczas
            I love Marketing & Technology AI Day. Do publikacji wniosła perspektywę zarządzania zmianą oraz trzy
            case studies AI jako warstwy poprawiającej decyzje sprzedażowe.
        </AuthorProfile>

        <AuthorProfile name="Patryk Omiotek" image="/authors/patryk-omiotek.jpg" breakBefore>
            Założyciel Web Amigos, architekt oprogramowania z ponad 15-letnim doświadczeniem. Projektuje agentów AI
            i dedykowane systemy cyfrowe łączące dane, procesy i automatyzację. Współpracował między innymi ze
            startupami z Doliny Krzemowej oraz z Academy of Motion Picture Arts and Sciences, SiriusXM,
            ProSiebenSat.1 i Disney. W publikacji współtworzy case studies dotyczące agentowego researchu,
            monitoringu rynku i asystenta wiedzy opartego na RAG.
        </AuthorProfile>

        <AuthorProfile name="Mateusz Wyciślik" missing="brak fotografii autora; profil opracowano na podstawie dostarczonej transkrypcji.">
            Praktyk wzrostu z ponad dziesięcioletnim doświadczeniem, współtwórca ICMO i GigaSell.AI oraz autor
            metodyki Growplan. Od kilku lat prowadzi podcast „Growth Hacking po polsku” i newsletter Growth Letter.
            Do publikacji wniósł mapę praktycznych zastosowań AI w generowaniu leadów i sprzedaży B2B, w tym pełny
            proces rozmowa discovery → transkrypcja → raport persony → wstępnie uzupełniony kwestionariusz → demo.
        </AuthorProfile>

        <h2 className="toc">Kogo świadomie pominięto</h2>
        <Txt className="justify">
            Maciej Biegajewski dostarczył metryczkę, lecz w folderze źródłowym nie było jego artykułu. Zgodnie z zasadą
            redakcyjną osoba bez wkładu źródłowego nie została dodana do sekcji autorów. Jeżeli materiał zostanie
            dostarczony przed wydaniem, należy ponownie ocenić mapę treści i dopiero wtedy dołączyć profil.
        </Txt>

        <h2 className="toc">Plan działania na 30 dni</h2>
        <Table
            columns={[
                {header: 'Tydzień', accessor: 'week'},
                {header: 'Rezultat', accessor: 'result'},
                {header: 'Bramka', accessor: 'gate'},
            ]}
            data={[
                {week: '1', result: 'Mapa procesu, baseline, ryzyko i 20 przypadków testowych', gate: 'Jeden właściciel i jedna hipoteza'},
                {week: '2', result: 'Copilot używany ręcznie, zapis poprawek i błędów', gate: 'Rubryka jakości działa na próbce'},
                {week: '3', result: 'Automatyczny transport danych i kolejka zatwierdzeń', gate: 'Logi, fallback i kill switch'},
                {week: '4', result: 'Porównanie A/B lub przed/po oraz decyzja stop/go', gate: 'Korzyść netto przy zachowanych guardrailach'},
            ]}
        />
        <Txt className="justify">
            Zacznij od procesu, który boli, ale którego błąd da się zatrzymać przed klientem. Zbuduj dowód, że wynik jest
            lepszy od baseline’u. Dopiero wtedy zwiększaj wolumen i autonomię. <HL>Najlepszym wdrożeniem nie jest to,
            które najwięcej robi samo, lecz to, które najpewniej poprawia decyzje ludzi</HL>.
        </Txt>
        <Sidenote>
            Do finalnego wydania nadal brakuje metryczek Michała Trubacza i Piotra Cieluchowskiego oraz fotografii
            Mateusza Wyciślika. Treść workflowu Mateusza została już uzupełniona na podstawie jego transkrypcji.
        </Sidenote>
    </Chapter>
)

export default Content;
