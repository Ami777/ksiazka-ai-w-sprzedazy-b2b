import {CheckList} from "@/book-elements/elements/CheckList/CheckList.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

export const SecurityCheckListPart = () => (
    <>
        <PB/>
        <h2 className="toc">Checklista bezpieczeństwa</h2>

        <Txt className="justify">
            Na koniec zostawiam Cię z gotową checklistą. Możesz sprawdzić, czy każdy z tych elementów jest spełniony, jeszcze zanim wystartujesz w świat. Tak unikniesz kłopotów!
        </Txt>

        <Sidenote>
            Nie krępuj się i zaznaczaj w książce, które elementy masz już załatwione - od tego jest. Jeżeli wolisz - pod linkiem i kodem QR znajdziesz interaktywną wersję, która na Twoim urządzeniu zapisuje, gdzie już jesteś.
        </Sidenote>

        <CheckList
            qr={{id: 'security'}}
            items={[
                {
                    title: "Polityka komunikacji",
                    description: 'Stwórz odpowiednie informacje na temat phishingu oraz poinformuj użytkowników, jak będzie przebiegała komunikacja.',
                },
                {
                    title: "Zawsze sprawdzaj i czyść dane od użytkowników",
                    description: 'Upewnij się, że nie ufasz danym pochodzącym od użytkowników i odpowiednio je zabezpieczasz.',
                },
                {
                    title: "Stosuj odpowiednie hashe oraz silne uwierzytelnienie",
                    description: 'Nie przechowuj haseł użytkowników w niebezpieczny sposób, stosuj odpowiednie algorytmy hashowania z solą.',
                },
                {
                    title: "Uważaj, jak wiele pokazują błędy",
                    description: 'Zwróć uwagę, czy błędy nie obnażają zbyt wiele informacji publicznie.',
                },
                {
                    title: "Nie dopuszczaj do wycieków danych nadmiarowych",
                    description: 'Ogranicz ilość informacji przesyłanych publicznie, w tym na Twój frontend.',
                    pb: true,
                },
                {
                    title: "Włącz profesjonalne logowanie i monitoring",
                    description: 'Upewnij się, że logujesz wszystkie kluczowe elementy i działania w aplikacji oraz że monitorujesz jej działanie.',
                },
                {
                    title: "Ukrywaj dane poufne, jak klucze",
                    description: 'Nigdy nie przechowuj własnych haseł, kluczy i tokenów w kodzie. Stosuj do tego minimalnie zmienne środowiskowe.',
                },
                {
                    title: "Zadbaj o nagłówki bezpieczeństwa",
                    description: 'Dodaj w aplikacji odpowiednie nagłówki tak, aby przeglądarka klienta dodatkowo zabezpieczyła Twoją aplikację.',
                },
                {
                    title: "Ustawiaj limity",
                    description: 'Upewnij się, że aplikacja jest odporna na zmasowane ataki, dzięki odpowiednim limitom. Sprawdź, czy krytyczne akcje, jak logowanie czy odzyskiwanie hasła, mają bardzo restrykcyjną ilość prób.',
                },
                {
                    title: "Dbaj o bezpieczeństwo swoich paczek i regularnie sprawdzaj ich podatności",
                    description: 'Wykonaj audyt aktualności wszystkich zewnętrznych narzędzi, paczek, komponentów i innych bibliotek.',
                },
                {
                    title: "Bezpieczeństwo aplikacji AI",
                    description: 'Jeżeli Twoja aplikacja integruje się z AI lub LLMami, to upewnij się, że przeciwdziałasz atakom specyficznym dla nich, jak prompt injection.',
                },
                {
                    title: "Symulacja ataku",
                    description: 'Wykorzystaj narzędzie ZAP, aby sprawdzić, czy Twój backend i frontend są bezpieczne.',
                    pb: true,
                },
                {
                    title: "Symulacja brute force / DoS / DDoS",
                    description: 'Wykorzystaj narzędzia takie jak ab, LOIC, Hulk, aby sprawdzić, czy Twoje aplikacje są odporne na zmasowane ataki.',
                },
            ]}
        />
    </>
)