import {TitleWithFullscreenBg} from "@/book-elements/elements/TitleWithFullscreenBg/TitleWithFullscreenBg.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {Tips} from "@/book-elements/elements/Tips/Tips.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {AutoQr} from "@/book-elements/elements/AutoQr/AutoQr.tsx";
import { HL } from "@/book-elements/elements/Highlight/HL";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

export const StaticDeployPart = () => (
    <>
        <TitleWithFullscreenBg className="toc" breakBefore>
            Hosting statycznych plików (HTML, CSS, JS)
        </TitleWithFullscreenBg>

        <Txt className="justify">
            Warto zauważyć, że wrzucenie plików statycznych, takich jak landingi, może być podobnie proste, jak w
            przypadku hostingu PHP (który też działa z takimi stronami). Jednak często możemy tu wrzucić dużo więcej!
            Pliki statyczne to często frontend aplikacji lub apka PWA. Omawialiśmy ich typy w rozdziale "Zanim
            zaczniesz".
        </Txt>

        <h4>
            Co to jest Cloudflare Pages?
        </h4>

        <Txt className="justify">
            <HL>Cloudflare Pages</HL> to platforma do <HL>hostingu stron statycznych i aplikacji front-endowych</HL> (np.
            opartych na frameworkach jak React, Vue, Svelte, Astro czy Next.js). Umożliwia automatyczne
            <HL>budowanie i wdrażanie aplikacji z repozytorium Git (GitHub, GitLab)</HL> bez potrzeby konfigurowania
            własnych serwerów.
        </Txt>

        <Tips title="Dlaczego warto?" tips={[
            'Szybkość – Hosting przez sieć CDN Cloudflare daje błyskawiczne ładowanie strony na całym świecie.',
            'Automatyzacja – Wystarczy push do repo – reszta dzieje się sama.',
            'Darmowy plan – Wiele funkcji (w tym edge functions) dostępnych za darmo. Właściwie bez większych ograniczeń.',
            'Bezpieczeństwo – Automatyczny HTTPS, ochrona DDoS i firewall w pakiecie.',
            'Integracja z backendem – Możliwość połączenia z bazami danych, API i funkcjami serverless.',
        ]}/>

        <PB/>

        <h4>
            Jak korzystać z Cloudflare Pages?
        </h4>

        <NumberedList items={[
            {
                title: 'Zaloguj się',
                description: <center>
                    <AutoQr
                        id="claudflare-pages"
                        url="https://pages.cloudflare.com/"
                        className="w-1/4"
                    />
                </center>,
            },
            {
                title: 'Podłącz repozytorium Git',
                description: 'Wybierz repozytorium ze swoją aplikacją frontendową, które jest na GitHubie.',
            },
            {
                title: 'Wybierz framework i wpisz komendę build',
                description: <>Np. <HL>npm run build</HL>) i folder output (np. <HL>dist</HL> lub <HL>build</HL>). Niżej rozwiązanie zagadki, co tu wpisać.</>,
            },
            {
                title: 'Kliknij “Deploy”',
                description: 'Twoja strona będzie dostępna online w kilka sekund.',
            },
            {
                title: '(Opcjonalnie) Skonfiguruj własną domenę',
                description: 'Możesz również wybrać konkretną domenę, aby Twoja aplikacja lub strona była dostępna pod konkretnym adresem.',
            },
        ]}/>

        <Txt className="justify">Pod poniższym linkiem znajdziesz dokładne instrukcje dla dziesiątek konkretnych technologii webowych, aby wiedzieć, co wpisać i jak uruchomić Twoją aplikację:</Txt>

        <PB/>

        <center>
            <AutoQr
                id="claudflare-pages-framework-guides"
                url="https://developers.cloudflare.com/pages/framework-guides/"
                className="w-1/5"
            />
        </center>

    </>
)