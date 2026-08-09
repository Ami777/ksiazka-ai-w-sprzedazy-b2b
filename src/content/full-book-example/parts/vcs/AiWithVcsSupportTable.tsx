import {Table} from "@/book-elements/elements/Table/Table.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";

export const AiWithVcsSupportTable = () => {
    return <Table
        columns={[
            {
                "header": "Nazwa Narzędzia",
                "accessor": "toolName"
            },
            {
                "header": "Funkcje i opis (Integracja z VCS)",
                "accessor": "description"
            }
        ]}
        data={[
            {
                "toolName": "Cursor",
                "description": "Jako edytor oparty na VS Code, Cursor naturalnie integruje się z Git. Umożliwia commitowanie (zapisywanie zmian i kolejnych wersji), tworzenie gałęzi i rozwiązywanie konfliktów bezpośrednio z edytora. Dodatkowo, funkcje AI pomagają w lepszym zrozumieniu zmian w kodzie przed commitowaniem."
            },
            {
                "toolName": "Windsurf",
                "description": "Jako IDE, Windsurf oferuje integrację z VCS, umożliwiając commitowanie, tworzenie gałęzi i rozwiązywanie konfliktów. Funkcje AI mogą wspierać proces przeglądu kodu (code review) i ułatwiać zrozumienie zmian przed ich zatwierdzeniem."
            },
            {
                "toolName": "GitHub Copilot",
                "description": <>Oferuje sugestie kodu w czasie rzeczywistym i autouzupełnianie, co przyspiesza proces tworzenia commitów. Pomaga w pisaniu lepszego kodu, który jest łatwiejszy do śledzenia w VCS. Sam Copilot nie integruje się bezpośrednio z Git, ale wspiera tworzenie kodu, który jest commitowany w wielu edytorach kodu. <HL>Aktualnie GitHub jest bardzo dobry i posiada darmową wersję.</HL></>
            },
            {
                "toolName": "Codeium",
                "description": "Codeium, podobnie jak Copilot, wspiera programistę w pisaniu kodu, który następnie jest commitowany do repozytorium Git. Nie oferuje bezpośredniej integracji z VCS, ale jako bardzo wszechstronna wtyczka pomaga w tworzeniu czystszego i bardziej zrozumiałego kodu, co ułatwia pracę z historią zmian w Git. Codeium to mój ulubiony darmowy asystent AI!"
            },
            {
                "toolName": "Blackbox AI",
                "description": "Blackbox AI może automatycznie generować wiadomości commit (wiadomości mówiące o zmianach w kodzie) na podstawie zmian w kodzie, co ułatwia dokumentowanie historii projektu w Git. Pomaga w tworzeniu bardziej opisowych i zrozumiałych wiadomości."
            }
        ]}
    />
}