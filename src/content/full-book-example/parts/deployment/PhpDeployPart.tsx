import {TitleWithFullscreenBg} from "@/book-elements/elements/TitleWithFullscreenBg/TitleWithFullscreenBg.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {AutoQr} from "@/book-elements/elements/AutoQr/AutoQr.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {Tips} from "@/book-elements/elements/Tips/Tips.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";
import {Img} from "@/book-elements/elements/Img/Img.tsx";

export const PhpDeployPart = () => (
    <>
        <TitleWithFullscreenBg className="toc" breakBefore>
            Hosting PHP
        </TitleWithFullscreenBg>

        <Txt className="justify">
            PHP pozostaje jednym z fundamentów tworzenia stron internetowych, napędzając wszystko, od osobistych blogów
            po aplikacje na poziomie korporacyjnym. Poniżej znajdziesz zestawienie kilku popularnych i niedrogich
            hostingów PHP.
        </Txt>

        <h4>
            Hostinger: budżetowa potęga ze wzmocnieniami AI
        </h4>

        <Txt className="justify">
            Plany hostingowe Hostinger zaczynają się od 2,49 USD miesięcznie (z rabatami), oferując obsługę PHP 8.3,
            serwery LiteSpeed i niestandardowy panel hPanel. Ich infrastruktura obejmuje dziewięć globalnych centrów
            danych, w tym lokalizacje w USA, Europie i Azji, zapewniając niskie opóźnienia dla zróżnicowanych
            geograficznie odbiorców. Wprowadzenie w 2025 roku Hostinger Horizons, zestawu narzędzi opartego na sztucznej
            inteligencji, automatyzuje optymalizację serwerów i poprawki bezpieczeństwa, zmniejszając ręczną interwencję
            dla programistów.
        </Txt>

        <div className="flex items-center">
            <div className="w-3/4">
                <NumberedList items={[
                    {
                        title: 'Cena:',
                        description: 'od 2,49 USD/miesiąc',
                    },
                    {
                        title: 'PHP:',
                        description: 'Obsługa PHP 8.3',
                    },
                    {
                        title: 'Serwery:',
                        description: 'LiteSpeed',
                    },
                    {
                        title: 'Panel:',
                        description: 'hPanel',
                    },
                ]}/>
            </div>
            <center className="w-1/4">
                <AutoQr
                    className="w-full"
                    id="hostinger"
                    url="https://hostinger.com?REFERRALCODE=KGTAMIDAMZGH"
                    refInfo="Link referencyjny. Dostaniesz 20% zniżki + 2 miesiące gratis, ja zarobię."
                />
            </center>
        </div>

        <Tips title="Zalety" tips={[
            'Niska cena.',
            'Globalne centra danych.',
            'Wsparcie AI.',
        ]}/>

        <center>
            <Img src="/hostinger.png" screen className="w-full"/>
        </center>

        <PB/>

        <h4>
            IONOS: bezpieczeństwo klasy korporacyjnej w bezkonkurencyjnych cenach
        </h4>

        <Txt className="justify">
            IONOS wyprzedza konkurencję dzięki wprowadzeniu stawki początkowej 1,00 USD miesięcznie za plan hostingowy
            Plus, który obejmuje nieograniczoną przestrzeń dyskową, bezpłatny SSL i ochronę DDoS. W przeciwieństwie do
            wielu budżetowych hostów, IONOS zapewnia kompatybilność z PHP 8.3 na wszystkich poziomach i oferuje
            zastrzeżony panel sterowania usprawniony pod kątem wdrożeń WordPress.
        </Txt>

        <div className="flex items-center">
            <div className="w-3/4">
                <NumberedList items={[
                    {
                        title: 'Cena:',
                        description: 'od 1,00 USD/miesiąc (promocja)',
                    },
                    {
                        title: 'PHP:',
                        description: 'Obsługa PHP 8.3',
                    },
                    {
                        title: 'Przestrzeń dyskowa:',
                        description: 'Nieograniczona',
                    },
                    {
                        title: 'Bezpieczeństwo:',
                        description: 'Darmowy SSL i ochrona DDoS',
                    },
                ]}/>
            </div>
            <center className="w-1/4">
                <AutoQr
                    className="w-full"
                    id="ionos"
                    url="https://aklam.io/9jgqdB"
                    refInfo="Link referencyjny. Otrzymasz do $150 gratis, ja też i jeszcze posadzimy drzewo."
                />
            </center>
        </div>

        <Tips title="Zalety" tips={[
            'Bardzo niska cena początkowa.',
            'Bezpieczeństwo klasy korporacyjnej.',
            'Nieograniczona przestrzeń dyskowa.',
        ]}/>

        <PB/>

        <h4>
            Bluehost: hosting przyjazny dla początkujących z integracją WordPress
        </h4>

        <Txt className="justify">
            Podstawowy plan Bluehost zaczyna się od 2,95 USD miesięcznie, w tym darmowa domena na pierwszy rok i
            nielimitowana przepustowość. Niestandardowy panel Bluehost upraszcza zarządzanie wersjami PHP i oferuje
            instalacje jednym kliknięciem dla frameworków takich jak Laravel i Symfony.
        </Txt>

        <div className="flex items-center">
            <div className="w-3/4">
                <NumberedList items={[
                    {
                        title: 'Cena:',
                        description: 'od 2,95 USD/miesiąc',
                    },
                    {
                        title: 'PHP:',
                        description: 'Obsługa PHP 7.4 - 8.3',
                    },
                    {
                        title: 'Przepustowość:',
                        description: 'Nielimitowana',
                    },
                    {
                        title: 'WordPress:',
                        description: 'Łatwa integracja z WordPress',
                    },
                ]}/>
            </div>
            <center className="w-1/4">
                <AutoQr
                    className="w-full"
                    id="bluehost"
                    url="https://bluehost.sjv.io/c/6147156/1376228/11352"
                    refInfo="Link referencyjny. Otrzymasz specjalną ofertę, a ja prowizję."
                />
            </center>
        </div>

        <Tips title="Zalety" tips={[
            'Przyjazny dla początkujących.',
            'Integracja z WordPress.',
            'Darmowa domena na pierwszy rok.',
        ]}/>

        <PB/>

        <h4>
            GoogieHost: darmowy hosting z ukrytymi wadami
        </h4>

        <Txt className="justify">
            GoogieHost oferuje całkowicie darmowy hosting PHP z 1 GB przestrzeni dyskowej, 5 GB przepustowości i
            dostępem do instalatora skryptów Softaculous. W przeciwieństwie do InfinityFree, obejmuje bezpłatny SSL
            przez Let’s Encrypt i obsługuje PHP 8.0, choć bez OPcache.
        </Txt>

        <NumberedList items={[
            {
                title: 'Cena:',
                description: 'Darmowy',
            },
            {
                title: 'PHP:',
                description: 'Obsługa PHP 8.0',
            },
            {
                title: 'Przestrzeń dyskowa:',
                description: '1 GB',
            },
            {
                title: 'Przepustowość:',
                description: '5 GB',
            },
        ]}/>

        <Tips title="Wady" tips={[
            'Intruzywne reklamy.',
            'Ograniczone zasoby.',
            'Brak OPcache.',
        ]}/>

        <PB/>

        <h4>
            InfinityFree: nielimitowany darmowy hosting z krytycznymi ograniczeniami
        </h4>

        <Txt className="justify">
            InfinityFree zapewnia nieograniczoną przestrzeń dyskową i przepustowość dla stron PHP, obsługując do PHP
            8.2. Jednak brakuje hostingu poczty e-mail, automatycznych kopii zapasowych i dostosowywania SSL, co wymaga
            ręcznego odnawiania Let’s Encrypt.
        </Txt>

        <NumberedList items={[
            {
                title: 'Cena:',
                description: 'Darmowy',
            },
            {
                title: 'PHP:',
                description: 'Obsługa PHP do 8.2',
            },
            {
                title: 'Przestrzeń dyskowa:',
                description: 'Nielimitowana',
            },
            {
                title: 'Przepustowość:',
                description: 'Nielimitowana',
            },
        ]}/>

        <Tips title="Wady" tips={[
            'Brak hostingu e-mail.',
            'Brak automatycznych kopii zapasowych.',
            'Brak dostosowywania SSL.',
        ]}/>

        <PB/>

        <h4>
            Cloudways: hosting chmurowy premium
        </h4>

        <Txt className="justify">
            Cloudways zaczyna się od 12 USD miesięcznie dla serwerów DigitalOcean, oferując zaawansowane funkcje.
            Użytkownicy mogą wdrażać aplikacje PHP na AWS, Google Cloud lub Linode z automatycznym skalowaniem i
            środowiskami stagingowymi.
        </Txt>

        <div className="flex items-center">
            <div className="w-3/4">
                <NumberedList items={[
                    {
                        title: 'Cena:',
                        description: 'od 12 USD/miesiąc',
                    },
                    {
                        title: 'PHP:',
                        description: 'Obsługa PHP 7.4 - 8.3',
                    },
                    {
                        title: 'Cache:',
                        description: 'PHP-FPM, Redis, Varnish Cache',
                    },
                    {
                        title: 'Chmura:',
                        description: 'AWS, Google Cloud, Linode',
                    },
                ]}/>
            </div>
            <center className="w-1/4">
                <AutoQr
                    className="w-full"
                    id="cloudways"
                    url="https://www.cloudways.com/en/?id=1911454"
                    refInfo="Link referencyjny. Otrzymuję prowizję."
                />
            </center>
        </div>

        <Tips title="Zalety" tips={[
            'Skalowalność chmury.',
            'Dedykowane zasoby.',
            'Środowiska stagingowe.',
        ]}/>

        <PB/>

        <h2>Podsumowanie</h2>

        <Table
            columns={[
                {
                    header: 'Nazwa i opis',
                    accessor: 'nameDescription',
                },
                {
                    header: 'Parametry',
                    accessor: 'parameters',
                },
                {
                    header: 'Ocena i popularność',
                    accessor: 'ratingPopularity',
                },
            ]}
            data={[
                {
                    nameDescription: <><HL>Hostinger</HL><br/>Budżetowa potęga ze wzmocnieniami AI.</>,
                    parameters: <>Cena: od 2,49 USD/miesiąc<br/>PHP: Obsługa PHP 8.3<br/>Serwery: LiteSpeed</>,
                    ratingPopularity: <>Ocena: 4.7/5<br/>Popularność: 92/100</>,
                },
                {
                    nameDescription: <><HL>IONOS</HL><br/>Bezpieczeństwo klasy korporacyjnej w bezkonkurencyjnych
                        cenach.</>,
                    parameters: <>Cena: od 1,00 USD/miesiąc (promocja)<br/>PHP: Obsługa PHP 8.3<br/>Przestrzeń dyskowa:
                        Nieograniczona</>,
                    ratingPopularity: <>Ocena: 4.5/5<br/>Popularność: 85/100</>,
                },
                {
                    nameDescription: <><HL>Bluehost</HL><br/>Hosting przyjazny dla początkujących z integracją
                        WordPress.</>,
                    parameters: <>Cena: od 2,95 USD/miesiąc<br/>PHP: Obsługa PHP 7.4 - 8.3<br/>Przepustowość:
                        Nielimitowana</>,
                    ratingPopularity: <>Ocena: 4.3/5<br/>Popularność: 79/100</>,
                },
                {
                    nameDescription: <><HL>GoogieHost</HL><br/>Darmowy hosting z ukrytymi wadami.</>,
                    parameters: <>Cena: Darmowy<br/>PHP: Obsługa PHP 8.0<br/>Przestrzeń dyskowa: 1 GB</>,
                    ratingPopularity: <>Ocena: 3.1/5<br/>Popularność: 65/100</>,
                },
                {
                    nameDescription: <><HL>InfinityFree</HL><br/>Nielimitowany darmowy hosting z krytycznymi
                        ograniczeniami.</>,
                    parameters: <>Cena: Darmowy<br/>PHP: Obsługa PHP do 8.2<br/>Przestrzeń dyskowa: Nielimitowana</>,
                    ratingPopularity: <>Ocena: 2.9/5<br/>Popularność: 58/100</>,
                },
                {
                    nameDescription: <><HL>Cloudways</HL><br/>Premium Managed Cloud Hosting.</>,
                    parameters: <>Cena: od 12 USD/miesiąc<br/>PHP: Obsługa PHP 7.4 - 8.3<br/>Cache: PHP-FPM, Redis,
                        Varnish Cache</>,
                    ratingPopularity: <>Ocena: 4.6/5<br/>Popularność: 81/100</>,
                },
            ]}
        />

        <PB/>

        <h3>Jak wrzucić aplikację PHP?</h3>

        <Txt className="justify">
            Chociaż uruchomienie aplikacji PHP na serwerze może się różnić w szczegółach, szczególnie jeżeli mówimy o
            stworzeniu bazy danych, to co do zasady składa się z dwóch elementów: wrzuceniu plików przez FTP i
            utworzeniu bazy w phpMyAdmin. Poniżej znajdziesz dokładne instrukcje, jak to zrobić.
        </Txt>


        <div className="flex flex-row justify-around">
            <div className="w-1/4">
                <Txt className="m-0 text-center">Utworzenie bazy danych</Txt>
                <AutoQr
                    id="pma-tutorial"
                    url="https://youtu.be/tz5iWA9tbpE?si=PRg9yKSr0uLp3loF&t=292"
                />
            </div>
            <div className="w-1/4">
                <Txt className="m-0 text-center">Wrzucenie plików przez FTP</Txt>
                <AutoQr
                    id="ftp-vscode-tutorial"
                    url="https://www.youtube.com/watch?v=G1R5H6pnOyc"
                />
            </div>
        </div>
    </>
)