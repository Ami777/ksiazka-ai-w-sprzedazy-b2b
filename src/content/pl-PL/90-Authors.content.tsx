import {ReactNode} from "react";
import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";
import {AutoQr} from "@/book-elements/elements/AutoQr/AutoQr.tsx";

type AuthorLink = {
    id: string,
    url: string,
    label: string,
};

const AuthorProfile = ({name, image, children, breakBefore, links}: {
    name: string,
    image?: string,
    children: ReactNode,
    breakBefore?: boolean,
    links?: AuthorLink[],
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
                        className="w-32 h-40 rounded-md shrink-0 bg-top bg-cover"
                        style={{backgroundImage: `url(${image})`}}
                    />
                ) : null}
                <div>
                    <h2 className="mt-0 mb-3 text-2xl">{name}</h2>
                    <div className="text-sm">{children}</div>
                </div>
            </div>
            {links?.length ? (
                <div className="mt-5 flex flex-wrap items-start justify-center gap-8 text-center">
                    {links.map(link => (
                        <AutoQr
                            key={link.id}
                            id={link.id}
                            url={link.url}
                            refInfo={link.label}
                            noShortening
                            className="mb-0! w-28!"
                        />
                    ))}
                </div>
            ) : null}
        </section>
    </>
)

const Content = () => (
    <Chapter
        intro={{
            title: 'Autorzy',
            subtitle: 'Praktycy sprzedaży, technologii, wdrożeń i komunikacji.',
        }}
        colorSchema={{accent: '#3e3a67', textOnAccent: '#ffffff', lightBg: '#e9e7f5'}}
    >
        <h2 className="toc">Metryczka autorów</h2>
        <Txt className="justify">
            Autorzy patrzą na AI z perspektywy sprzedaży, zarządzania zespołem, automatyzacji, technologii i
            komunikacji. Ten sam proces opisują więc handlowiec, menedżer oraz osoba, która musi go bezpiecznie zbudować
            i utrzymać.
        </Txt>

        <AuthorProfile name="Piotr Cieluchowski">
            Pokazuje, jak opisać styl wizualny marki, utrzymać kontekst pomiędzy slajdami i zbudować powtarzalny
            system produkcji materiałów sprzedażowych wspierany przez modele analizujące tekst i obraz.
        </AuthorProfile>

        <AuthorProfile
            name="Katarzyna Gorzędowska"
            image="/authors/katarzyna-gorzedowska.png"
            links={[{id: 'author-gorzedowska', url: 'https://aiwnieruchomosciach.pl', label: 'AI w nieruchomościach'}]}
        >
            Przedsiębiorczyni i inwestorka na rynku nieruchomości. Wykorzystuje AI i social media do wsparcia
            sprzedaży, wynajmu i marketingu. Tworzy materiały i społeczność „AI + social media w nieruchomościach”. Do
            publikacji dostarczyła studium przypadku automatyzacji komunikacji z klientami i najemcami.
        </AuthorProfile>

        <AuthorProfile
            name="Tomasz Guzik"
            image="/authors/tomasz-guzik.jpeg"
            links={[{id: 'author-guzik', url: 'https://eduheros.pl', label: 'EduHeros'}]}
        >
            Przedsiębiorca, twórca internetowy i autor książki „The Funnelist”. Uczy oraz wdraża automatyzacje i AI w
            biznesie. Do publikacji wniósł praktykę szybkiej analizy, sprawdzania lejków, tworzenia materiałów i
            automatyzacji procesów marketingowo-sprzedażowych.
        </AuthorProfile>

        <AuthorProfile
            name="Jarosław Kałasz"
            image="/authors/jaroslaw-kalasz.png"
            links={[{id: 'author-kalasz', url: 'https://itrix.pl', label: 'ITrix'}]}
        >
            Przedsiębiorca i założyciel ITrix. Pomaga firmom porządkować sprzedaż przez automatyzację procesów,
            wdrożenia CRM i cyfryzację operacji. W publikacji współtworzy praktyczne procesy wyszukiwania klientów oraz
            proces rozmowa → zapis → CRM → wiadomość podsumowująca.
        </AuthorProfile>

        <AuthorProfile name="Jakub Król" image="/authors/jakub-krol.png">
            Od 15 lat wdraża rozwiązania IT w biznesie. Jako Head of AI projektował i odpowiadał za wdrożenie
            dedykowanych rozwiązań AI w małych i średnich firmach oraz globalnych organizacjach. Szkolił setki osób i
            dziesiątki firm. Do publikacji wniósł materiał o analizie nowych rynków, dostosowaniu komunikacji i
            wielojęzycznym pozyskiwaniu klientów B2B.
        </AuthorProfile>

        <AuthorProfile
            name="Szymon Mierzwa"
            image="/authors/szymon-mierzwa.jpg"
            links={[{id: 'author-mierzwa', url: 'https://www.instagram.com/szymon.mierzwa', label: 'Instagram'}]}
        >
            Ekspert marek osobistych i biznesów usługowych. Autor książki „Zarabiaj kiedy śpisz”, twórca programów
            edukacyjnych i praktyk automatyzacji sprzedaży w social mediach. Do publikacji wniósł doświadczenia z
            automatyzacji pracy seterów oraz audytu rozmów handlowych względem firmowego standardu.
        </AuthorProfile>

        <AuthorProfile name="Michał Mól">
            @TODO UZUPEŁNIĆ
        </AuthorProfile>

        <AuthorProfile
            name="Patryk Omiotek"
            image="/authors/patryk-omiotek.jpg"
            links={[{id: 'author-omiotek', url: 'https://ragen.ai', label: 'Ragen'}]}
        >
            Założyciel Web Amigos, architekt oprogramowania z ponad 15-letnim doświadczeniem. Projektuje agentów AI
            i dedykowane systemy cyfrowe łączące dane, procesy i automatyzację. Współpracował między innymi ze
            startupami z Doliny Krzemowej oraz z Academy of Motion Picture Arts and Sciences, SiriusXM,
            ProSiebenSat.1 i Disney. W publikacji współtworzy studia przypadków dotyczące analizy wykonywanej przez agentów,
            monitorowania rynku i asystenta tworzącego odpowiedzi na podstawie firmowej wiedzy.
        </AuthorProfile>

        <AuthorProfile
            name="Anna Prończuk-Omiotek"
            image="/authors/anna-pronczuk-omiotek.png"
            links={[
                {id: 'author-pronczuk-webamigos', url: 'https://webamigos.pl/', label: 'Web Amigos'},
                {id: 'author-pronczuk-newsletter', url: 'https://annapro.pl/newsletter', label: 'Newsletter AnnaPRO'},
            ]}
        >
            Założycielka SalesYY i AnnaPRO, liderka zespołu konsultantów AI w sprzedaży, marketingu i HR. Od ponad
            15 lat wspiera firmy w rozwoju kompetencji handlowych i wdrażaniu technologii; pracowała z ponad 450
            organizacjami, między innymi Mercedes-Benz, Santander, GE, Medicover, Allegro, Otodom i T-Mobile. Jest
            prelegentką konferencji krajowych i międzynarodowych; w 2024 r. zajęła pierwsze miejsce podczas
            I love Marketing & Technology AI Day. Do publikacji wniosła perspektywę zarządzania zmianą oraz trzy
            studia przypadków, w których AI wspiera decyzje sprzedażowe.
        </AuthorProfile>

        <AuthorProfile name="Michał Trubacz">
            Wniósł do książki doświadczenie z kwalifikacją sprzedaży B2B, jakością szans sprzedaży i wykorzystaniem AI do
            ujednolicania decyzji. Celem tego podejścia nie jest maksymalizacja liczby kontaktów, lecz
            wcześniejsze rozpoznawanie szans o realnym potencjale.
        </AuthorProfile>

        <AuthorProfile name="Mateusz Wyciślik">
            Praktyk wzrostu z ponad dziesięcioletnim doświadczeniem, współtwórca ICMO i GigaSell.AI oraz autor
            metodyki Growplan. Od kilku lat prowadzi podcast „Growth Hacking po polsku” i newsletter Growth Letter.
            Do publikacji wniósł mapę praktycznych zastosowań AI w pozyskiwaniu kontaktów i sprzedaży B2B, w tym pełny
            proces: rozmowa rozpoznająca potrzeby → zapis → raport o odbiorcy → wstępnie uzupełniony kwestionariusz → pokaz rozwiązania.
        </AuthorProfile>
    </Chapter>
)

export default Content;
