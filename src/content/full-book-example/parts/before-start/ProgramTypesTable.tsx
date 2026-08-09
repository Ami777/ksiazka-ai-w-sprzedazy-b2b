import {Table, TableColumn, TableData} from "@/book-elements/elements/Table/Table.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";

export function ProgramTypesTable() {
    const columns: TableColumn[] = [
        { header: "Rozwiązanie", accessor: "combinedDescription" },
        { header: "Zalety i wady", accessor: "prosCons" },
    ];


    const data: TableData[] = [
        {
            combinedDescription: (
                <>
                    <strong>Strony webowe</strong>
                    <br />
                    Proste dokumenty wyświetlane w przeglądarce internetowej. Zazwyczaj
                    statyczne, ale mogą zawierać elementy interaktywne.
                    <HL>Przykłady: proste blogi, strony informacyjne, landingi</HL>
                </>
            ),
            prosCons: (
                <>
                    <strong>Zalety:</strong>
                    <br />
                    Łatwe w tworzeniu i hostingu, dostępne na każdym urządzeniu z
                    przeglądarką, dobre do wyświetlania statycznej treści.
                    <br />
                    <strong>Wady:</strong>
                    <br />
                    Ograniczona interaktywność, nieodpowiednie dla skomplikowanych
                    aplikacji, wymagają połączenia z internetem.
                </>
            ),
        },
        {
            combinedDescription: (
                <>
                    <strong>Aplikacje webowe</strong>
                    <br />
                    Interaktywne aplikacje działające na serwerze i dostępne przez
                    przeglądarkę internetową.
                    <HL>Przykłady: Gmail, Facebook, bankowość online</HL>
                </>
            ),
            prosCons: (
                <>
                    <strong>Zalety:</strong>
                    <br />
                    Kompatybilność międzyplatformowa, brak konieczności instalacji,
                    łatwiejsze aktualizacje (po stronie serwera).
                    <br />
                    <strong>Wady:</strong>
                    <br />
                    Wymagają połączenia z internetem, mogą być wolniejsze niż aplikacje
                    natywne, ograniczony dostęp do zasobów urządzenia.
                </>
            ),
            pb: true,
        },
        {
            combinedDescription: (
                <>
                    <strong>Aplikacje mobilne</strong>
                    <br />
                    Aplikacje zaprojektowane do działania na urządzeniach mobilnych, takich
                    jak smartfony i tablety.
                    <HL>Przykłady: Instagram, Uber, gry mobilne</HL>
                </>
            ),
            prosCons: (
                <>
                    <strong>Zalety:</strong>
                    <br />
                    Zoptymalizowane dla urządzeń mobilnych, dostęp do zasobów urządzenia
                    (kamera, GPS), mogą działać offline.
                    <br />
                    <strong>Wady:</strong>
                    <br />
                    Wymagają instalacji, rozwój specyficzny dla platformy (iOS, Android),
                    aktualizacje wymagają działania użytkownika. <HL>Zarabianie często wiąże się z oddaniem 15/30% Googlowi/Applowi.</HL>
                </>
            ),
        },
        {
            combinedDescription: (
                <>
                    <strong>Progresywne Aplikacje Webowe (PWA)</strong>
                    <br />
                    Aplikacje webowe oferujące wrażenia zbliżone do aplikacji natywnych, w
                    tym funkcjonalność offline i możliwość instalacji.
                    <HL>Przykłady: Twitter Lite, Starbucks PWA, Pinterest PWA</HL>
                </>
            ),
            prosCons: (
                <>
                    <strong>Zalety:</strong>
                    <br />
                    Międzyplatformowe (działają na każdym urządzeniu z przeglądarką),
                    możliwość instalacji (można dodać do ekranu głównego), funkcjonalność
                    offline, nie wymagają dystrybucji przez sklep z aplikacjami (ani płacenia prowizji dla Apple i Google).
                    <br />
                    <strong>Wady:</strong>
                    <br />
                    Ograniczony dostęp do niektórych zasobów urządzenia, brak powiadomień
                    push na iOS, możliwe problemy z kompatybilnością przeglądarek.
                </>
            ),
        },
        {
            combinedDescription: (
                <>
                    <strong>Aplikacje desktopowe</strong>
                    <br />
                    Aplikacje instalowane bezpośrednio na systemie operacyjnym komputera
                    (Windows, macOS, Linux).
                    <HL>Przykłady: Microsoft Office, Adobe Photoshop, Zoom</HL>
                </>
            ),
            prosCons: (
                <>
                    <strong>Zalety:</strong>
                    <br />
                    Pełny dostęp do zasobów systemu, mogą działać offline, wysoka
                    wydajność.
                    <br />
                    <strong>Wady:</strong>
                    <br />
                    Specyficzne dla platformy (różne wersje dla różnych systemów
                    operacyjnych), wymagają instalacji, aktualizacje wymagają działania
                    użytkownika.
                </>
            ),
            pb: true,
        },
        {
            combinedDescription: (
                <>
                    <strong>Inne</strong>
                    <br />
                    Ta kategoria obejmuje specjalistyczne aplikacje, takie jak systemy
                    wbudowane lub narzędzia wiersza poleceń.
                    <HL>Przykłady: Firmware urządzeń, narzędzia wiersza poleceń (np. Git)</HL>
                </>
            ),
            prosCons: (
                <>
                    <strong>Zalety:</strong>
                    <br />
                    Wysoce wyspecjalizowane do konkretnych zadań, mogą działać w
                    środowiskach o ograniczonych zasobach.
                    <br />
                    <strong>Wady:</strong>
                    <br />
                    Ograniczony interfejs użytkownika, często wymagana specjalistyczna
                    wiedza, ograniczona kompatybilność międzyplatformowa.
                </>
            ),
        },
    ];


    return <Table columns={columns} data={data} />;
}