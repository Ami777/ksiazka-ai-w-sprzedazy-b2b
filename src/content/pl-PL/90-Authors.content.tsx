import {ReactNode} from "react";
import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {Img} from "@/book-elements/elements/Img/Img.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";

const AuthorProfile = ({name, image, children, missing}: {
    name: string,
    image?: string,
    children: ReactNode,
    missing?: string,
}) => (
    <section className="my-8 p-5 rounded-xl border border-gray-200 bg-white-by-medium break-inside-avoid-page">
        <div className="flex gap-6 items-start">
            {image ? (
                <Img src={image} className="w-32 h-32 object-cover rounded-full shrink-0 mb-0"/>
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

        <AuthorProfile name="Katarzyna Gorzędowska" image="/authors/katarzyna-gorzedowska.png">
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

        <AuthorProfile name="Tomasz Guzik" image="/authors/tomasz-guzik.jpeg">
            Przedsiębiorca, twórca internetowy i autor książki „The Funnelist”. Uczy oraz wdraża automatyzacje i AI w
            biznesie. Do publikacji wniósł praktykę szybkiego researchu, walidacji lejków, tworzenia materiałów i
            automatyzacji procesów marketingowo-sprzedażowych.
        </AuthorProfile>

        <AuthorProfile name="Mateusz Wyciślik" missing="brak metryczki, fotografii i zapowiedzianego materiału o pełnym flow discovery → raport → demo.">
            W finalnym wydaniu Mateusz przedstawi proces wykorzystywany do szybszego rozpoznawania potrzeb klienta na
            rozmowach discovery, przygotowania raportu i zbudowania demo. Obecnie publikacja zawiera wyłącznie szkielet
            tego workflowu, wyraźnie oznaczony jako materiał oczekujący na uzupełnienie.
        </AuthorProfile>

        <h2 className="toc">Kogo świadomie pominięto</h2>
        <Txt className="justify">
            Maciej Biegajewski, Anna Prończuk-Omiotek i Patryk Omiotek dostarczyli metryczki, lecz w folderze źródłowym
            nie było ich artykułów. Zgodnie z zasadą redakcyjną osoby bez wkładu źródłowego nie zostały dodane do sekcji
            autorów. Jeżeli materiał zostanie dostarczony przed wydaniem, należy ponownie ocenić mapę treści i dopiero
            wtedy dołączyć profil.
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
            Przed wydaniem usuń tę notę po uzupełnieniu wszystkich brakujących metryczek i flow Mateusza Wyciślika.
        </Sidenote>
    </Chapter>
)

export default Content;
