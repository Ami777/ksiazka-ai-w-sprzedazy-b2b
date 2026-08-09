import {Table, TableColumn, TableData} from "@/book-elements/elements/Table/Table.tsx";

export const DebuggingInAppsTable = () => {
    const debuggingTableColumns: TableColumn[] = [
        {
            header: "Platforma / aplikacja",
            accessor: "platform",
        },
        {
            header: "Metody debugowania",
            accessor: "debuggingMethods",
        },
        {
            header: "Narzędzia",
            accessor: "tools",
        },
        {
            header: "Poziom trudności",
            accessor: "difficulty",
        },
    ];

    const debuggingTableData: TableData[] = [
        {
            platform: "WordPress",
            debuggingMethods:
                "Wyświetlanie komunikatów błędów, włączanie trybu debugowania, sprawdzanie logów serwera.",
            tools: "Wtyczki do debugowania (np. Query Monitor), panel administracyjny WordPress.",
            difficulty: "Łatwy",
        },
        {
            platform: "Strony i PWA",
            debuggingMethods:
                "Używanie narzędzi deweloperskich w przeglądarce (konsola, elementy, sieć), alerty JavaScript.",
            tools: "Przeglądarki (np. Chrome, Firefox) z narzędziami deweloperskimi.",
            difficulty: "Średni",
        },
        {
            platform: "Aplikacje webowe",
            debuggingMethods:
                "Podobnie jak strony i PWA, dodatkowo debugowanie po stronie serwera (logi, debuggery).",
            tools: "Narzędzia deweloperskie przeglądarki, narzędzia do debugowania backendu (np. Xdebug).",
            difficulty: "Średni do trudnego",
        },
        {
            platform: "Aplikacje mobilne (Android i iOS)",
            debuggingMethods:
                "Używanie logów aplikacji, debugowanie zdalne przez USB.",
            tools:
                "Android Studio (Android), Xcode (iOS), narzędzia deweloperskie przeglądarki (do debugowania WebView).",
            difficulty: "Trudny",
        },
        {
            platform: "Inne (np. aplikacje desktopowe)",
            debuggingMethods: "Wyświetlanie komunikatów błędów, logowanie do plików.",
            tools: "Debuggery specyficzne dla języka i platformy (np. Visual Studio Debugger).",
            difficulty: "Zależy od platformy",
        },
    ];

    return <Table columns={debuggingTableColumns} data={debuggingTableData} />

}