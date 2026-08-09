import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {AutoQr} from "@/book-elements/elements/AutoQr/AutoQr.tsx";
import {Fig} from "@/book-elements/elements/Img/Fig.tsx";
import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

export const CyberSecTestingPart = () => (
    <>
        <PB/>
        <h2 className="toc">Testowanie bezpieczeństwa</h2>

        <Txt className="justify">
            Przede wszystkim - testuj! Możesz samodzielnie wykonywać "ataki" na swoją aplikację i ją testować. Na przykład za
            pomocą:
        </Txt>

        <NumberedList items={[
            {
                title: 'DoS',
                description: <>Wykonaj atak <HL>DoS</HL> za pomocą bezpłatnego narzędzia <HL>ab</HL> lub innych.</>,
            },
            {
                title: 'DDoS',
                description: <>Przeprowadź atak <HL>DDoS</HL> za pomocą odpowiedniego narzędzia. Przykładowo, możesz
                    użyć narzędzi takich jak <HL>LOIC</HL> (Low Orbit Ion Cannon) lub <HL>Hulk</HL>, ale pamiętaj, że
                    przeprowadzanie ataków DDoS jest nielegalne i może prowadzić do poważnych konsekwencji prawnych.
                    Testuj tylko na własnych systemach lub za zgodą właściciela testowanego systemu.</>,
            },
        ]}/>

        <Txt className="justify">
            Istnieją automatyczne skanery podatności. <HL>OpenVAS, ZAP (Zed Attack Proxy)</HL> lub inne:
            <center><AutoQr url="https://owasp.org/www-community/Vulnerability_Scanning_Tools" id="owasp-scanning-tools" className="w-1/5"/></center>
        </Txt>

        <Txt className="justify">
            Możesz także zlecić przeprowadzenie tzw. <HL>pentestów</HL> profesjonalnej firmie. <HL>Bardzo polecam tę
            drogę, jeżeli chcesz stworzyć poważny i bezpieczny produkt - możesz w ten sposób sporo oszczędzić!</HL>
        </Txt>

        <Txt className="justify">
            Moim ulubionym narzędziem jest <HL>ZAP (Zed Attack Proxy).</HL> Ponieważ jest bardzo prosty w użyciu,
            całkowicie darmowy i ciągle aktualizowany - nie masz wymówek! Pokażę Ci teraz, jak przetestować swoją
            aplikację pod kątem bezpieczeństwa "z zewnątrz", czyli odporność na typowe próby ataków przez osoby nie
            mające dostępu do Twojego kodu.
        </Txt>

        <center>
            <Fig className="w-2/3" screen src="/zap-proxy.png">
                Wiem, nie wygląda zbyt nowocześnie, za to jest prosto i bardzo skutecznie! Źródło: zaproxy.org.
            </Fig>
        </center>

        <PB/>

        <h3>Zaatakuj własną aplikację - jak to zrobić?</h3>

        <Txt className="justify">
            Przede wszystkim ZAP jest skanerem podatności aplikacji webowych, więc tylko takie możesz za jego pomocą
            testować. Jeżeli jednak masz np. aplikację mobilną, to istnieje szansa, że posiadasz chociażby backend.
            Każdy rodzaj backendu sprawdzisz również w ten sam sposób.
        </Txt>

        <NumberedList
            items={[
                {
                    title: 'Uruchom ZAP',
                    description: <>
                        Pobierz darmowy program ZAP na swój komputer, zainstaluj go i uruchom. Tutaj znajdziesz linki do
                        pobrania:
                        <center>
                            <AutoQr
                                className="w-1/5"
                                url="https://www.zaproxy.org/download/"
                                id="zap-download"
                            />
                        </center>
                    </>,
                },
                {
                    title: 'Uruchom aplikacje',
                    description: 'Uruchom swoje aplikacje. Jeżeli posiadasz i frontend, i backend, to uruchom obie. Powinny być w takim stanie, by działały poprawnie.',
                },
                {
                    title: 'Wpisz adres i atakuj frontend',
                    description: <>W interfejsie ZAP wybierz <HL>Quick Start -&gt; Automated Scan</HL>. W polu <HL>URL
                        to attack</HL> wpisz adres swojej aplikacji. Zacznij od frontendu. Przykładowy, prawidłowy adres
                        to <HL>http://localhost:3000</HL>. Po kliknięciu przycisku <HL>Attact / Start Scan</HL> ZAP
                        zacznie atakować.</>,
                    pb: true,
                },
                {
                    title: 'Poczekaj na wyniki, a potem zaatakuj backend',
                    description: <>Na koniec otrzymasz raport. Jeżeli widzisz tam jakiekolwiek problemy - skopiuj je.
                        Następnie wróć do <HL>Quick Start -&gt; Automated Scan</HL>. Wpisz teraz adres backendu i
                        zaatakuj go. Ponownie poczekaj na raport i skopiuj go w całości.</>
                },
                {
                    title: 'Daj AI poprawić błędy bezpieczeństwa',
                    description: 'Po zakończeniu ataków i skopiowaniu raportów, otwórz swojego asystenta AI i wykorzystaj poniższy prompt, aby poprawić bezpieczeństwo swojej aplikacji.'
                },
            ]}
        />

        <AiPrompt
            qr={{id: 'zap-report'}}
            prompt={
                `Użyłem ZAP, aby przeskanować moją aplikację pod kątem bezpieczeństwa. Podczas skanowania otrzymałem informacje o następujących błędach i problemach:
---

# Raport ZAP dla frontendu:
\`\`\`
[tu wklej raport z frontendu]
\`\`\`

# Raport ZAP dla backendu:
\`\`\`
[tu wklej raport z backendu]
\`\`\`

---
Popraw wszystkie te potencjalne błędy bezpieczeństwa. Jeżeli któryś z nich wymaga dodatkowych działań ode mnie, np. aktualizacji środowiska, to napisz mi jasno w punktach co mam zrobić.
`
            }
        />
    </>
)