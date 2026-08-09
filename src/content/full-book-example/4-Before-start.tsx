import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {ProgramTypesTable} from "./parts/before-start/ProgramTypesTable.tsx";
import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {TechnologyComparisonTable} from "./parts/before-start/TechnologyComparisonTable.tsx";
import {Img} from "@/book-elements/elements/Img/Img.tsx";
import {FullscreenQuote} from "@/book-elements/layout/FullscreenQuote/FullscreenQuote.tsx";
import {Tips} from "@/book-elements/elements/Tips/Tips.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {Table} from "@/book-elements/elements/Table/Table.tsx";
import {TitleWithFullscreenBg} from "@/book-elements/elements/TitleWithFullscreenBg/TitleWithFullscreenBg.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Zanim zaczniesz',
            subtitle: 'Zanim wyruszysz, musisz zebrać drużynę! Czy coś...'
        }}
        bookmark={{
            title: 'Zanim zaczniesz',
        }}
        colorSchema={{
            accent: '#552644',
            textOnAccent: 'white',
            lightBg: '#fae5ff',
        }}
    >
        <Chapter>
            <h2>Zanim zaczniesz</h2>

            <Txt className="justify">
                Jak za chwilę zauważysz, nawet przed rozpoczęciem warto się odpowiednio przygotować, aby potem lepiej
                nakierować AI. Właśnie dlatego <HL>wybór odpowiedniego rodzaju i sposobu wykonywania swojej aplikacji
                jest kluczowy.</HL> Gdzie można popełnić błąd? Przede wszystkim, robiąc to w bardziej skomplikowany
                sposób, niż jest to potrzebne. Oprócz tego łatwo narazić się na wchodzenie na nieznane, grząskie tereny.
            </Txt>

            <center>
                <Img src="/start.jpg" className="w-2/3"/>
            </center>
        </Chapter>

        <Chapter>
            <h2 className="toc">Najpierw - co chcesz zrobić</h2>

            <Txt className="justify">
                Aby wiedzieć, co masz do wyboru, najpierw musisz zdecydować, co tak naprawdę chcesz zbudować i w jaki
                sposób chcesz to dystrybuować. Oto kilka opcji, które masz dostępne i są najczęściej używane:
            </Txt>

            <ProgramTypesTable/>

            <Txt className="justify">
                Jeżeli nadal nie masz pewności co do tego, w jaki sposób zbudować aplikację, to spróbuj zadać poniższe
                pytanie do swojego ulubionego LLM-u.
            </Txt>

            <AiPrompt
                qr={{id: 'i-want-to-build-app'}}
                prompt={
                    `Chcę zbudować aplikację, ale nie jestem pewien, jakiego typu powinna być. Zastanawiam się nad stroną internetową, aplikacją webową, mobilną, desktopową, PWA lub być może inną. Nigdy wcześniej tego nie robiłem, więc jestem zupełnym laikiem.

Zadaj mi pytania tak, abym mógł lepiej określić, która opcja będzie dla mnie najlepsza. Proszę, zadawaj pytania w prosty i zrozumiały sposób, bez technicznego żargonu. Skup się na tym, co chcę osiągnąć, jakie funkcje są dla mnie ważne i jakie mam ograniczenia (np. budżet, czas).

Chcę, żebyś zadał mi serię pytań, które pomogą mi krok po kroku zrozumieć moje potrzeby i możliwości, a następnie na podstawie moich odpowiedzi zasugerował najlepszy typ aplikacji dla mojego projektu.`
                }
                response={
                    `Rozumiem, chcesz zbudować aplikację. Na początek, żeby lepiej zrozumieć Twoje potrzeby, chciałbym zadać Ci kilka prostych pytań...`
                }
            />

            <FullscreenQuote
                quote="You should use the right tool for the job. But that means you have to understand the job."
                author="Martin Fowler" keyword="Architekt, autor książek"/>

            <h2 className="toc">Potem - jak chcesz to stworzyć</h2>

            <Txt className="justify">
                Teraz, kiedy masz już wybrany konkretny typ aplikacji, warto wybrać, z jakiej technologii skorzystasz.
                Jest to równie ważny wybór, który determinuje cenę serwerów, prostotę ich obsługi, możliwości aplikacji
                oraz prostotę jej budowania.
            </Txt>

            <Sidenote>
                Jeżeli masz już doświadczenie w jakiejś technologii, to zapewne łatwiej będzie Ci ją wybrać. To dlatego,
                że <HL>jakiekolwiek zrozumienie kodu, który da Ci AI, daje Ci większą kontrolę.</HL> Zobaczysz to w
                kolejnych rozdziałach. <br/><br/>
                Oczywiście, jeżeli czujesz się 100% Vibe Coderem, a żadna technologia nie jest Ci znana, to może to mieć
                dla Ciebie mniejsze znaczenie.
            </Sidenote>

            <TechnologyComparisonTable/>

            <Txt className="justify">
                Oto kolejny prompt dla Ciebie - tym razem służący do wyboru odpowiedniej technologii. Pamiętaj, żeby
                stosować go po wybraniu typu aplikacji, nie na odwrót!
            </Txt>

            <AiPrompt
                qr={{id: 'what-technology-to-use'}}
                prompt={
                    `Chcę zbudować aplikację (np. mobilną - uzupełnij), ale nie wiem, którą technologię wybrać. Słyszałem o HTML+CSS, WordPressie, PHP, Node.js, Pythonie, Javie, Swift, ale nie mam pojęcia, co będzie dla mnie najlepsze. Jestem zupełnym laikiem w tych sprawach.

Przy wyborze technologii zależy mi na dwóch rzeczach:

1.  Koszt serwerów: Chcę, aby serwery, na których będzie działać moja aplikacja, były jak najtańsze.
2.  Łatwość wdrożenia: Chcę, aby wrzucenie aplikacji na serwer było proste i szybkie. Nie chcę spędzać godzin na konfiguracji i rozwiązywaniu problemów.


Jakie pytania powinieneś mi zadać, abym mógł lepiej określić, która technologia będzie dla mnie najlepsza, biorąc pod uwagę te dwa kryteria? Pytaj w prosty sposób. Skup się na tym, jakie funkcje ma mieć aplikacja, jaki mam budżet na serwery i ile czasu mogę poświęcić na wdrożenie.


Chcę, żebyś zadał mi serię pytań, które pomogą mi krok po kroku zrozumieć moje potrzeby i możliwości, a następnie na podstawie moich odpowiedzi zasugerował najlepszą technologię dla mojego projektu, uwzględniając koszt serwerów i łatwość wdrożenia.`
                }
                response={
                    `Wybór technologii zależy od wielu czynników, a koszty serwerów i łatwość wdrożenia to świetny punkt wyjścia. Postaram się pomóc Ci podjąć najlepszą decyzję.
                    
Zacznijmy od kilku pytań...`
                }
            />

            <PB/>

            <h2 className="toc">Gotowe stacki dla Twojej apki webowej</h2>

            <Txt className="justify">
                Jeżeli chcesz właśnie zrobić aplikację webową lub aplikację, np. PWA, to przedstawiam Ci gotowe,
                sprawdzone rozwiązania, które są proste.
            </Txt>

            <Sidenote>
                To, co za chwilę zobaczysz, to tak zwany <HL>stack technologiczny</HL>. Stack technologiczny to nic
                innego jak zestaw narzędzi i technologii, które razem współpracują, aby stworzyć kompletną aplikację.
                Powstały one po to, aby wybierać technologie, które są sprawdzone, dobrze ze sobą współpracują i nie ma
                żadnego problemu, żeby później z nich skorzystać, rozbudowywać i wrzucać na serwer.
            </Sidenote>

            <Tips title="Zalety sprawdzonych technologii" tips={[
                'Są proste w użyciu.',
                'Wszystkie narzędzia AI doskonale je wspierają.',
                'Są szybkie i potrafią dosyć dużo zrobić.',
                'Hostowanie ich na serwerze w fazie deploymentu jest tanie.',
            ]}/>

            <h3>Nowoczesne Stacki JavaScript</h3>
            <Txt className="justify">JavaScript niezmiennie dominuje w ekosystemie aplikacji webowych, oferując szeroki
                wachlarz frameworków i bibliotek zarówno dla frontendu, jak i backendu. Poniżej znajdziesz kilka
                popularnych stacków opartych na JavaScript, które ułatwią Ci szybkie rozpoczęcie pracy nad Twoją
                aplikacją.</Txt>

            <TitleWithFullscreenBg breakBefore Icon={({className}: { className?: string }) => <Img src="/mern.png"
                                                                                                   className={className}/>}>
                MERN Stack (MongoDB, Express.js, React, Node.js)
            </TitleWithFullscreenBg>

            <Txt className="justify">MERN Stack to popularny wybór do tworzenia nowoczesnych, dynamicznych aplikacji
                webowych. Łączy w sobie prostotę JavaScript z wydajnością i elastycznością nowoczesnych narzędzi.</Txt>
            <NumberedList items={[
                {
                    title: 'MongoDB',
                    description: 'Baza danych NoSQL przechowująca dane w formacie JSON, idealna do szybkiego prototypowania i skalowania.',
                },
                {
                    title: 'Express.js',
                    description: 'Framework backendu upraszczający tworzenie API i zarządzanie routingiem.',
                },
                {
                    title: 'React',
                    description: 'Biblioteka do budowy interfejsów użytkownika, znana ze swojej komponentowej architektury i wydajności.',
                },
                {
                    title: 'Node.js',
                    description: 'Środowisko uruchomieniowe JavaScript po stronie serwera, umożliwiające pisanie backendu w JavaScript.',
                },
            ]}/>

            <PB/>

            <Tips title="Zastosowania" tips={[
                'Aplikacje typu SPA (Single Page Application)',
                'Platformy e-learningowe',
                'Dashboardy analityczne',
                'Platformy społecznościowe'
            ]}/>

            <center>
                <Img src="/Understanding%20the%20MERN%20Stack%20-%20visual%20selection.svg" className="w-2/3"/>
            </center>

            <TitleWithFullscreenBg breakBefore Icon={({className}: { className?: string }) => <Img src="/mean.png"
                                                                                                   className={className}/>}>
                MEAN Stack (MongoDB, Express.js, Angular, Node.js)
            </TitleWithFullscreenBg>

            <Txt className="justify">MEAN Stack, podobnie jak MERN, oferuje kompleksowe rozwiązanie do tworzenia
                aplikacji webowych, ale z wykorzystaniem Angulara jako frameworku frontendowego. Jest to dobry wybór,
                jeśli cenisz sobie strukturę i porządek w kodzie.</Txt>
            <NumberedList items={[
                {
                    title: 'MongoDB',
                    description: 'Baza danych NoSQL.',
                },
                {
                    title: 'Express.js',
                    description: 'Framework backendu.',
                },
                {
                    title: 'Angular',
                    description: 'Framework do budowy dynamicznych aplikacji SPA, oferujący pełną integrację z TypeScript.',
                },
                {
                    title: 'Node.js',
                    description: 'Środowisko JavaScript po stronie serwera.',
                },
            ]}/>

            <PB/>

            <Tips title="Zalety" tips={[
                'Pełna integracja TypeScript w całym stacku',
                'Mocno ustrukturyzowany kod dzięki Angularowi',
                'Modułowa architektura ułatwiająca rozwój dużych aplikacji'
            ]}/>

            <center>
                <Img src="/Understanding%20the%20MEAN%20Stack%20-%20visual%20selection.svg" className="w-full"/>
            </center>

            <TitleWithFullscreenBg breakBefore Icon={({className}: { className?: string }) => <Img src="/expressjs.svg"
                                                                                                   className={className}/>}>
                React + Node.js + Express + MySQL
            </TitleWithFullscreenBg>

            <Txt className="justify">Ten stack łączy w sobie nowoczesny frontend Reacta z solidną i niezawodną relacyjną
                bazą danych MySQL. Jest to idealne rozwiązanie dla aplikacji, które wymagają przechowywania danych w
                sposób uporządkowany i relacyjny.</Txt>
            <NumberedList items={[
                {
                    title: 'React',
                    description: 'Frontend.',
                },
                {
                    title: 'Node.js z Express',
                    description: 'Backend.',
                },
                {
                    title: 'MySQL',
                    description: 'Relacyjna baza danych.',
                },
            ]}/>
            <Tips title="Zastosowania" tips={[
                'Systemy e-commerce',
                'Aplikacje z rozbudowaną logiką biznesową',
                'Platformy zarządzania treścią'
            ]}/>

            <TitleWithFullscreenBg breakBefore Icon={({className}: { className?: string }) => <Img src="/nextjs.png"
                                                                                                   className={className}/>}>
                Next.js i jego ekosystem
            </TitleWithFullscreenBg>

            <Txt className="justify">Next.js to framework oparty na React, który znacząco rozszerza jego możliwości o
                funkcje renderowania po stronie serwera (SSR) i generowania statycznych stron (SSG). Dzięki temu Twoja
                aplikacja będzie szybka, wydajna i dobrze zoptymalizowana pod kątem SEO.</Txt>

            <Sidenote>
                Jeżeli chcesz być fancy i nowoczesny, to Next.js zdecydowanie jest fajnym rozwiązaniem! Dodatkowym
                plusem jest to, że w jednym projekcie jesteś w stanie stworzyć wszystko: frontend i backend.
            </Sidenote>

            <NumberedList items={[
                {
                    title: 'Next.js',
                    description: 'Framework React z funkcjami SSR/SSG.',
                },
                {
                    title: 'Bazy danych',
                    description: 'Elastyczny wybór (MySQL, PostgreSQL, MongoDB).',
                },
                {
                    title: 'Vercel/Netlify',
                    description: 'Platformy hostingowe zoptymalizowane dla Next.js.',
                },
            ]}/>


            <Tips title="Główne funkcje" tips={[
                'Server-Side Rendering (SSR)',
                'Static Site Generation (SSG)',
                'Incremental Static Regeneration (ISR)',
                'App Router (od wersji 13)'
            ]}/>


            <TitleWithFullscreenBg breakBefore Icon={({className}: { className?: string }) => <Img src="/nestjs.png"
                                                                                                   className={className}/>}>
                TypeScript + NestJS + React
            </TitleWithFullscreenBg>

            <Txt className="justify">Ten stack wykorzystuje zalety TypeScript w całym procesie tworzenia aplikacji, od
                frontendu po backend. Dzięki temu Twój kod będzie bardziej bezpieczny, czytelny i łatwiejszy w
                utrzymaniu.</Txt> To mój osobisty faworyt od wielu lat! Korzystam chętnie z tego stacku od mniejszych apek, po duże,
            biznesowe rozwiązania.

            <NumberedList items={[
                {
                    title: 'NestJS',
                    description: 'Framework backendowy oparty na TypeScript.',
                },
                {
                    title: 'React',
                    description: 'Frontend z TypeScript.',
                },
                {
                    title: 'Bazy danych',
                    description: 'Elastyczny wybór (MongoDB, PostgreSQL, MySQL).',
                },
            ]}/>
            <Tips title="Zastosowania" tips={[
                'Projekty korporacyjne',
                'Aplikacje SaaS'
            ]}/>

            <PB/>

            <center>
                <Img src="/Connecting%20NestJS%20with%20React.js%20Using%20TypeScript_%20A%20Great%20Idea%20-%20visual%20selection.svg" className="w-2/3"/>
            </center>

            <h3>Klasyczne rozwiązania PHP</h3>
            <Txt className="justify">Pomimo wzrostu popularności JavaScript, PHP nadal pozostaje istotnym językiem w
                rozwoju aplikacji webowych, oferując sprawdzone frameworki i integracje. Poniżej znajdziesz kilka
                popularnych rozwiązań opartych na PHP, które pozwolą Ci szybko stworzyć funkcjonalną aplikację
                webową.</Txt>

            <TitleWithFullscreenBg breakBefore Icon={({className}: { className?: string }) => <Img src="/laravel.png"
                                                                                                   className={className}/>}>
                Laravel i jego ekosystem
            </TitleWithFullscreenBg>

            <Txt className="justify">Laravel to obecnie najpopularniejszy framework PHP, znany ze swojej eleganckiej
                składni i bogatego zestawu funkcji. Jest to idealny wybór dla projektów, które wymagają szybkiego
                wdrożenia i łatwego utrzymania.</Txt>
            <NumberedList items={[
                {
                    title: 'Laravel',
                    description: 'Backend framework PHP.',
                },
                {
                    title: 'Blade',
                    description: 'Silnik szablonów.',
                },
                {
                    title: 'MySQL/PostgreSQL',
                    description: 'Bazy danych.',
                },
                {
                    title: 'Vue.js/React/Alpine.js',
                    description: 'Opcje frontendowe.',
                },
            ]}/>
            <Tips title="Zastosowania" tips={[
                'Aplikacje webowe',
                'Systemy zarządzania treścią',
                'Aplikacje e-commerce'
            ]}/>

            <TitleWithFullscreenBg breakBefore Icon={({className}: { className?: string }) => <Img src="/symfony.png"
                                                                                                   className={className}/>}>
                Symfony dla złożonych projektów
            </TitleWithFullscreenBg>

            <Txt className="justify">Symfony to drugi najpopularniejszy framework PHP, szczególnie ceniony w
                rozbudowanych aplikacjach korporacyjnych. Oferuje wysoką modułowość i solidną architekturę, co czyni go
                idealnym wyborem dla dużych i skomplikowanych projektów.</Txt>
            <NumberedList items={[
                {
                    title: 'Symfony',
                    description: 'Backend framework PHP.',
                },
                {
                    title: 'Twig',
                    description: 'Silnik szablonów.',
                },
                {
                    title: 'Doctrine',
                    description: 'ORM do obsługi bazy danych.',
                },
                {
                    title: 'Różne opcje frontendowe',
                    description: 'React, Vue.js, Angular.',
                },
            ]}/>

            <Tips title="Zastosowania" tips={[
                'Duże, złożone projekty',
                'Aplikacje korporacyjne'
            ]}/>

            <TitleWithFullscreenBg breakBefore Icon={({className}: { className?: string }) => <Img src="/lamp.png"
                                                                                                   className={className}/>}>
                LAMP Stack (Linux, Apache, MySQL, PHP)
            </TitleWithFullscreenBg>

            <Txt className="justify">LAMP to klasyczny stack, który mimo swojego wieku nadal pozostaje popularnym
                wyborem dla wielu projektów webowych. Jest to proste i sprawdzone rozwiązanie, idealne dla projektów z
                ograniczonym budżetem.</Txt>
            <NumberedList items={[
                {
                    title: 'Linux',
                    description: 'System operacyjny.',
                },
                {
                    title: 'Apache',
                    description: 'Serwer HTTP.',
                },
                {
                    title: 'MySQL',
                    description: 'Baza danych.',
                },
                {
                    title: 'PHP',
                    description: 'Język programowania.',
                },
            ]}/>
            <Tips title="Zastosowania" tips={[
                'Projekty z ograniczonym budżetem',
                'Tradycyjne strony internetowe',
                'Mniejsze aplikacje webowe'
            ]}/>

            <h3>Rozwiązania Serverless i Cloud-Native</h3>
            <Txt className="justify">Rok 2025 przynosi dalszy rozwój architektury serverless, która zmienia sposób
                myślenia o infrastrukturze i skalowalności aplikacji. Dzięki temu możesz skupić się na tworzeniu
                funkcjonalności, a nie na zarządzaniu serwerami.</Txt>

            <center>
                <Img src="/Understanding%20Serverless%20and%20Cloud-Native%20Architectures%20-%20visual%20selection.svg" className="w-full"/>
            </center>

            <TitleWithFullscreenBg breakBefore Icon={({className}: { className?: string }) => <Img src="/jamstack.png"
                                                                                                   className={className}/>}>
                Serverless i Jamstack
            </TitleWithFullscreenBg>

            <Txt className="justify">Architektura serverless eliminuje potrzebę zarządzania serwerami, pozwalając skupić
                się na rozwoju funkcjonalności. Jamstack to podejście do tworzenia aplikacji webowych, które łączy w
                sobie statyczne strony z dynamicznymi funkcjami, realizowanymi za pomocą API i funkcji serverless.</Txt>
            <NumberedList items={[
                {
                    title: 'AWS Lambda/Google Cloud Functions/Azure Functions',
                    description: 'Środowiska serverless.',
                },
                {
                    title: 'Statyczne generatory stron',
                    description: 'Gatsby, Hugo, Eleventy.',
                },
                {
                    title: 'Netlify/Vercel',
                    description: 'Platformy hostingowe.',
                },
                {
                    title: 'Headless CMS',
                    description: 'Contentful, Sanity, Strapi.',
                },
            ]}/>
            <Tips title="Zastosowania" tips={[
                'Aplikacje ze zmiennym obciążeniem',
                'Mikrousługi',
                'Projekty wymagające szybkiego wdrożenia i niskich kosztów początkowych'
            ]}/>

            <TitleWithFullscreenBg breakBefore Icon={({className}: { className?: string }) => <Img src="/claudflare.png"
                                                                                                   className={className}/>}>
                Cloudflare Stack dla SaaS
            </TitleWithFullscreenBg>

            <Txt className="justify">Nowoczesny stack bazujący na rozwiązaniach Cloudflare zyskuje na popularności,
                szczególnie w projektach SaaS. Oferuje globalną sieć brzegową, minimalne wymagania DevOps i doskonałą
                skalowalność, co czyni go idealnym wyborem dla startupów i aplikacji wymagających globalnej
                dystrybucji.</Txt>
            <NumberedList items={[
                {
                    title: 'Cloudflare Workers',
                    description: 'Serverless backend.',
                },
                {
                    title: 'Cloudflare D1/Neon',
                    description: 'Bazy danych.',
                },
                {
                    title: 'Cloudflare R2',
                    description: 'Przechowywanie plików.',
                },
                {
                    title: 'Next.js/React',
                    description: 'Frontend.',
                },
            ]}/>
            <Tips title="Zastosowania" tips={[
                'Startup SaaS',
                'Aplikacje wymagające globalnej dystrybucji',
                'Projekty z ograniczonym budżetem początkowym'
            ]}/>

            <PB/>

            <h3>Inne</h3>
            <Txt className="justify">Oczywiście wymienione wyżej technologie to jedynie przykłady. W praktyce jest ich
                bardzo dużo. Chociażby aplikacje mobilne można tworzyć w natywnych dla nich językach. Oprócz tego
                istnieje jeszcze C#, Java, Rust, Go + kilkadziesiąt znanych i jeszcze setki mniej znanych
                rozwiązań.</Txt>


            <center>
                <Img src="/Comparing%20-%20visual%20selection.svg" className="w-full"/>
            </center>

            <TitleWithFullscreenBg breakBefore Icon={({className}: { className?: string }) => <Img src="/python.png"
                                                                                                   className={className}/>}>
                Python z ekosystemem i AI
            </TitleWithFullscreenBg>

            <Txt className="justify">Bardzo często narzędzia AI podpowiadają wykorzystanie Pythona. To świetny pomysł,
                aby LLM był w stanie szybko Ci coś podpowiedzieć - bo dobrze go zna!</Txt>
            <Tips title="Plusy i minusy" tips={[
                'LLM jest nauczony najlepiej na JavaScripcie i właśnie Pythonie. Dzięki temu na pewno może Ci podpowiedzieć',
                'Python jest bardzo wszechstronnym językiem - możesz z nim zrobić dużo, szczególnie w związku z AI',
                'Python bywa ciężki do uruchomienia, a czasem w trakcie rozwoju projektu może się okazać, że potrzebujesz innych wersji języka czy paczek',
            ]}/>

            <center>
                <Img src="/Why%20Python%20is%20Great%20for%20AI%20and%20LLMs%20-%20visual%20selection.svg" className="w-2/3"/>
            </center>

            <PB/>

            <h2>Podsumowanie</h2>

            <Txt className="justify">Wybór jednego z przedstawionych stacków technologicznych znacząco upraszcza proces
                tworzenia aplikacji webowej. Gotowe połączenie sprawdzonych narzędzi pozwala skupić się na
                funkcjonalności i unikać problemów związanych z integracją poszczególnych elementów.</Txt>

            <Table
                columns={[
                    {
                        header: 'Stack technologiczny',
                        accessor: 'stack',
                    },
                    {
                        header: 'Zalety',
                        accessor: 'prosCons',
                    },
                    {
                        header: 'Zastosowanie',
                        accessor: 'useCases',
                    },
                ]}
                data={[
                    {
                        stack: 'MERN Stack',
                        prosCons: 'Jednolity język (JavaScript), elastyczność, skalowalność.',
                        useCases: 'SPA, platformy e-learningowe, dashboardy.',
                    },
                    {
                        stack: 'MEAN Stack',
                        prosCons: 'TypeScript, ustrukturyzowany kod, modułowość.',
                        useCases: 'Aplikacje korporacyjne, systemy zarządzania.',
                    },
                    {
                        stack: 'React + Node.js + Express + MySQL',
                        prosCons: 'Nowoczesny frontend, solidna baza danych, wydajność.',
                        useCases: 'E-commerce, aplikacje biznesowe, platformy treści.',
                    },
                    {
                        stack: 'Next.js i jego ekosystem',
                        prosCons: 'SSR/SSG, optymalizacja SEO, szybka wydajność.',
                        useCases: 'Strony e-commerce, blogi, platformy treści.',
                    },
                    {
                        stack: 'TypeScript + NestJS + React',
                        prosCons: 'Bezpieczeństwo typów, skalowalna architektura, modułowość.',
                        useCases: 'Projekty korporacyjne, aplikacje SaaS.',
                    },
                    {
                        stack: 'Laravel i jego ekosystem',
                        prosCons: 'Elegancka składnia, bogaty zestaw funkcji, szybkie wdrożenie.',
                        useCases: 'Aplikacje webowe, systemy zarządzania treścią, e-commerce.',
                    },
                    {
                        stack: 'Symfony dla złożonych projektów',
                        prosCons: 'Wysoka modułowość, solidna architektura, długoterminowe wsparcie.',
                        useCases: 'Duże, złożone projekty, aplikacje korporacyjne.',
                    },
                    {
                        stack: 'LAMP Stack (Linux, Apache, MySQL, PHP)',
                        prosCons: 'Prostota, ogromna baza wiedzy, niski koszt hostingu.',
                        useCases: 'Projekty z ograniczonym budżetem, tradycyjne strony, mniejsze aplikacje.',
                    },
                    {
                        stack: 'Serverless i Jamstack',
                        prosCons: 'Płacisz za użycie, automatyczna skalowalność, brak zarządzania infrastrukturą.',
                        useCases: 'Aplikacje ze zmiennym obciążeniem, mikrousługi, szybkie wdrożenia.',
                    },
                    {
                        stack: 'Cloudflare Stack dla SaaS',
                        prosCons: 'Brak kosztów początkowych, globalna sieć brzegowa, minimalne DevOps, skalowalność.',
                        useCases: 'Startup SaaS, globalna dystrybucja, ograniczony budżet początkowy.',
                    },
                    {
                        stack: 'Python',
                        prosCons: 'Świetnie działające podpowiedzi AI, duża wszechstronność.',
                        useCases: 'Machine learning, aplikacje narzędziowe, wydajne backendy.',
                    },
                ]}
            />

        </Chapter>


    </Chapter>
)

export default Content;