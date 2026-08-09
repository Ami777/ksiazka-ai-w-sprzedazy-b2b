import {TitleWithFullscreenBg} from "@/book-elements/elements/TitleWithFullscreenBg/TitleWithFullscreenBg.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {Tips} from "@/book-elements/elements/Tips/Tips.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {AutoQr} from "@/book-elements/elements/AutoQr/AutoQr.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

export const PaasDeployPart = () => (
    <>
        <TitleWithFullscreenBg className="toc" breakBefore>
            PaaS - czyli prosty i wydajny launch!
        </TitleWithFullscreenBg>

        <Sidenote>
            PaaS (Platform as a Service) to model chmurowy, który dostarcza platformę pozwalającą na tworzenie,
            uruchamianie i zarządzanie aplikacjami bez konieczności zajmowania się infrastrukturą. Dostawca PaaS
            zapewnia serwery, systemy operacyjne, bazy danych i inne narzędzia potrzebne do hostowania aplikacji.
        </Sidenote>

        <Tips title="Zalety PaaS" tips={[
            'Szybsze wdrożenie aplikacji - jeżeli skorzystasz z odpowiedniej platformy, to jej uruchomienie będzie dużo prostsze niż na zwykłych chmurach.',
            'Skalowalność - kiedy Twojej aplikacji zacznie używać więcej użytkowników, to nadal będzie działała płynnie.',
            'Oszczędność kosztów związanych z infrastrukturą - w praktyce zazwyczaj jest to rozwiązanie tańsze, biorąc pod uwagę dodatkowe wymagania na wielu innych platformach.',
            'Automatyczne aktualizacje i zarządzanie serwerami - to bardzo ważne, jeżeli Twoja aplikacja ma więcej niż kilka miesięcy. Nie musisz obawiać się np. o aktualizacje bezpieczeństwa.'
        ]}/>

        <PB/>

        <Tips title="Wady PaaS" tips={[
            'Ograniczona kontrola nad infrastrukturą - jeżeli potrzebujesz czegoś niestandardowego, np. chcesz trenować modele AI na serwerze - może to być utrudnione lub niemożliwe.',
            'Potencjalne problemy z kosztami (trudność w pełnym kontrolowaniu wydatków) - podobnie jak każde rozwiązanie chmurowe, również platformy PaaS mogą spowodować zwiększenie kosztów, gdy masz większy ruch na stronie.',
            'Zależność od dostawcy PaaS - większość dostawców może mieć własne rozwiązania, które Cię do niego "przywiązują". Nie martw się jednak - podam Ci takich, którzy to ograniczają, a jeszcze lepiej, gdy masz Dockera - wtedy jesteś niezależny od dostawcy infrastruktury.'
        ]}/>

        <Sidenote>
            Wcześniej poznaliśmy Dockera. Jedną z jego dużych zalet jest to, że nie musisz być uzależniony od dostawcy -
            czy to chmury, hostingu, serwera, czy właśnie infrastruktury PaaS. Masz pełną swobodę: jeśli gdzieś nie
            spodobają Ci się ceny albo jakość usług, możesz szybko to zmienić. Zachęcam Cię do skorzystania z Dockera,
            co prawda jest to pewna dodatkowa praca na początku, ale uniezależnia Cię od kaprysu innych firm.
        </Sidenote>

        <PB/>

        <h3>Vercel</h3>

        <Txt className="justify">
            Vercel jest aktualnie wiodącym, <HL>bardzo popularnym</HL> i znanym dostawcą usług PaaS. Instalacja i
            używanie aplikacji na Vercel jest <HL>bardzo proste</HL>. Warto wspierać Vercel, ponieważ buduje różne
            inne projekty, między innymi związane z wdrażaniem LLM u siebie, czy chociażby do generowania interfejsów za
            pomocą AI.
        </Txt>

        <Sidenote>
            W przeszłości pojawiały się informacje o tym, że Vercel jest dosyć drogi. Kilka tygodni przed napisaniem tej
            książki Vercel w swoim frameworku popełnił duży błąd bezpieczeństwa. Także zdarzają im się
            również pewne potknięcia.
            <div className="flex flex-row justify-around">
                <div className="w-1/5">
                    <Txt className="m-0 text-center">Błąd bezpieczeństwa Next.js</Txt>
                </div>
                <div className="w-1/5">
                    <Txt className="m-0 text-center">Krótki film o wysokich kosztach Vercela</Txt>
                </div>
            </div>
            <div className="flex flex-row justify-around">
                <div className="w-1/6">
                    <AutoQr
                        id="nextjs-security-bug"
                        url="https://github.com/advisories/GHSA-f82v-jwr5-mffw"
                    />
                </div>
                <div className="w-1/6">
                    <AutoQr
                        id="you-shouldnt-deploy-to-vercel"
                        url="https://www.youtube.com/shorts/q0WYsaKxyAE"
                    />
                </div>
            </div>
        </Sidenote>

        <Txt className="justify">
            Pomimo powyższych wątpliwości, Vercel nadal pozostaje prostym wyborem dla bardzo wielu programistów i
            startuperów. <HL>Jeżeli korzystasz z generowania interfejsów w v0 lub Twoja aplikacja jest w Next.js - to
            Vercel na pewno się sprawdzi!</HL> Aby rozpocząć, wejdź na poniższą dokumentację:
        </Txt>

        <center>
            <AutoQr
                id="vercel-docs"
                className="w-1/6"
                url="https://vercel.com/docs/getting-started-with-vercel"
            />
        </center>

        <PB/>

        <h3>Sevalla</h3>

        <Txt className="justify">
            Chcę Ci jednak dzisiaj pokazać alternatywną platformę, która może Ci się bardzo spodobać. Jest
            nią <HL>Sevalla</HL>. Jakie są różnice?
        </Txt>

        <Txt className="justify">
            Sevalla i Vercel to dwie platformy chmurowe, które oferują rozwiązania do hostowania aplikacji, statycznych
            stron internetowych oraz funkcji serwerless. Obie mają swoje unikalne cechy, które mogą być decydujące przy
            wyborze odpowiedniego narzędzia dla Twojego projektu. Poniżej znajdziesz szczegółowe porównanie tych
            platform.
        </Txt>

        <Table
            columns={[
                {
                    header: 'Cechy',
                    accessor: 'cechy',
                },
                {
                    header: 'Sevalla',
                    accessor: 'sevalla',
                },
                {
                    header: 'Vercel',
                    accessor: 'vercel',
                },
            ]}
            data={[
                {
                    cechy: 'Typ platformy',
                    sevalla: 'Platforma jako usługa (PaaS)',
                    vercel: 'Chmura dla aplikacji frontendowych i serwerless',
                },
                {
                    cechy: 'Obsługiwane technologie',
                    sevalla: 'Docker, Buildpacks, Nixpacks (20+ języków programowania), a nawet PHP',
                    vercel: 'Next.js (pierwsza klasa wsparcia), inne frameworki frontendowe',
                },
                {
                    cechy: 'Hostowanie statycznych stron',
                    sevalla: 'Cloudflare Edge Network (bezpłatne hostowanie)',
                    vercel: 'Globalny CDN z optymalizacją wydajności',
                },
                {
                    cechy: 'Baza danych',
                    sevalla: 'Zarządzane bazy danych (PostgreSQL, MySQL, Redis, MariaDB)',
                    vercel: 'Brak zarządzanych baz danych',
                },
                {
                    cechy: 'Skalowalność',
                    sevalla: 'Autoskalowanie aplikacji i procesów',
                    vercel: 'Automatyczne skalowanie funkcji serwerless',
                },
                {
                    cechy: 'Lokalizacje centrów danych',
                    sevalla: '25 lokalizacji (partnerstwo z Google Cloud Platform i Cloudflare)',
                    vercel: '18 lokalizacji',
                },
                {
                    cechy: 'Interfejs użytkownika',
                    sevalla: 'Prostota obsługi nawet dla osób nietechnicznych',
                    vercel: 'Bardzo intuicyjny interfejs',
                },
            ]}
        />

        <PB/>

        <Txt className="justify">
            Sevalla wyróżnia się kilkoma zaletami:
        </Txt>

        <NumberedList items={[
            {
                title: 'Kompleksowość usług',
                description: 'Sevalla oferuje pełne rozwiązania dla aplikacji, baz danych i statycznych stron internetowych. Możesz zarządzać wszystkim z jednego panelu.',
            },
            {
                title: 'Brak konieczności DevOps',
                description: 'Platforma eliminuje potrzebę posiadania zespołu DevOps dzięki automatycznym wdrożeniom i uproszczonym procesom zarządzania infrastrukturą.',
            },
            {
                title: 'Elastyczność technologiczna',
                description: 'Obsługa wielu języków programowania i frameworków, w tym aplikacji na Dockerze.',
            },
            {
                title: 'Bezpieczeństwo i niezawodność',
                description: 'Wbudowane rozwiązania oparte na Google Kubernetes Engine (GKE) oraz ochrona Cloudflare zapewniają stabilność i bezpieczeństwo.',
            },
            {
                title: 'Przystępne ceny',
                description: 'Model rozliczeń oparty na wykorzystaniu zasobów zamiast liczby użytkowników (brak opłat za miejsca).',
            },
        ]}/>

        <Txt className="justify">
            Sevalla obsługuje w praktyce ogrom technologii, od JavaScriptowych frameworków backend i frontend, przez
            PHP, Python i Ruby, na WordPressie kończąc. Ma również wsparcie dla Dockera, co sprawia, że można uruchomić
            jeszcze więcej języków. Najtańsza opcja (po bezpłatnym trialu) to koszt $5 / miesiąc. Co ciekawe - <HL>w
            przypadku wielu projektów, do dosyć sporej popularności, jest to zupełnie wystarczająca opłata, którą ciężko
            przekroczyć.</HL>
        </Txt>

        <Txt className="justify">
            Sevalla wyróżnia się jako bardziej kompleksowe rozwiązanie dla firm i agencji potrzebujących wszechstronnej
            platformy do zarządzania aplikacjami, bazami danych oraz statycznymi stron internetowych. Dzięki
            uproszczonym procesom zarządzania infrastrukturą oraz szerokiej gamie obsługiwanych technologii, <HL>Sevalla
            jest idealna dla zespołów technicznych i nietechnicznych</HL>. Dodatkowo atrakcyjny model cenowy oparty na
            wykorzystaniu zasobów sprawia, że jest to bardziej ekonomiczne rozwiązanie w porównaniu do Vercel w
            przypadku większych projektów.
        </Txt>

        <Txt className="justify">
            Jeżeli zależy Ci na prostocie obsługi, elastyczności technologicznej oraz pełnym wsparciu infrastruktury,
            Sevalla może być lepszym wyborem niż Vercel. Właśnie dlatego przedstawię Ci konkretny tutorial, jak <HL>uruchomić
            na świat</HL> Twoją apkę na Sevalla.
        </Txt>

        <h4>Uruchomienie Twojej aplikacji na Sevalla</h4>

        <Sidenote>
            <HL>Zacznij od backendu</HL><br/>
            Jeżeli posiadasz i backend, i frontend, jako osobne projekty, to całą procedurę rozpocznij
            od
            backendu.
        </Sidenote>

        <NumberedList
            items={[
                {
                    title: 'Na początek zarejestruj swoje konto',
                    description: <center>
                        <AutoQr
                            id="sevalla"
                            className="w-1/4"
                            url="https://sevalla.com/"
                        />
                    </center>,
                    // pb: true,
                },
                {
                    title: 'Kliknij kolejno: Applications -> Add Application -> Git Repository -> Private Repository',
                    description: <>
                        Po zalogowaniu się do Githuba, należy podać adres URL swojego repozytorium na Githubie i wybrać
                        odpowiednią gałąź. Jeżeli nie używasz gałęzi, albo nic nie zmieniałeś, prawdopodobnie będzie ona
                        miała nazwę <HL>main</HL>.
                    </>,
                },
                {
                    title: 'Wybierz nazwę dla swojej aplikacji oraz jej lokalizację.',
                    description: 'Wybierasz również wielkość środowiska uruchomieniowego. Można wybrać najmniejsze za 5 dolarów.',
                },
                {
                    title: 'Kliknij przycisk "Create and Deploy".',
                    description: 'Teraz, po kilku minutach, Twoja aplikacja powinna być już uruchomiona.',
                },
                {
                    title: 'Masz frontend?',
                    description: 'Jeżeli posiadasz i frontend, i backend aplikacji, to całą procedurę należy powtórzyć, ponownie dodając kolejną aplikację z drugim środowiskiem - frontendem. Warto tutaj zwrócić uwagę, że w przypadku frontendu możemy wybrać podczas dodawania: Static Sites -> Add site. Takie strony są darmowe, tak jak w przypadku Cloudflare Page.',
                },
            ]}
        />

        <Txt className="justify">
            W poniższym linku znajdziesz tutorial w formie 2-minutowego wideo. Co prawda jest tam inna nazwa, ale to
            dlatego, że Sevalla zmieniła kiedyś branding.
        </Txt>

        <center>
            <AutoQr
                id="sevalla-yt-tutorial"
                className="w-1/5"
                url="https://www.youtube.com/watch?v=JBbyMn7dNys"
            />
        </center>

        <PB/>

        <Txt className="justify">
            Natomiast poniżej znajdziesz dokumentację, która pokazuje krok po kroku proces wgrywania aplikacji w
            przeróżnych technologiach.
        </Txt>

        <center>
            <AutoQr
                id="sevalla-quick-start-docs"
                className="w-1/5"
                url="https://docs.sevalla.com/application-hosting/app-quick-start"
            />
        </center>

    </>
)