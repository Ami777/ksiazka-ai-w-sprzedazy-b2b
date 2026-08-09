import {Table, TableColumn, TableData} from "@/book-elements/elements/Table/Table.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";

export function TechnologyComparisonTable() {
    const columns: TableColumn[] = [
        { header: "Technologia, opis, przykłady", accessor: "description" },
        { header: "Zalety i wady", accessor: "prosCons" },
    ];


    const data: TableData[] = [
        {
            description: (
                <>
                    <strong>HTML + CSS</strong>
                    <br />
                    Standardowe języki do tworzenia struktury i stylu stron internetowych.
                    <br />
                    <HL>Przykłady: Każda strona, którą widzisz w Internecie, używa HTML i CSS.</HL>
                </>
            ),
            prosCons: (
                <>
                    <strong>Zalety:</strong>
                    <br />
                    Łatwe do nauczenia podstawy.
                    <br />
                    Świetne do treści statycznych.
                    <br />
                    Uniwersalnie wspierane przez przeglądarki.
                    <br />
                    <strong>Wady:</strong>
                    <br />
                    Nie są językiem programowania (ograniczona interaktywność samodzielnie).
                    <br />
                    Wymagają JavaScript do dynamicznego zachowania.
                    <br />
                    Mogą stać się złożone dla dużych projektów.
                </>
            ),
        },
        {
            description: (
                <>
                    <strong>WordPress i inne CMS-y</strong>
                    <br />
                    Systemy zarządzania treścią, które umożliwiają tworzenie i zarządzanie
                    stronami internetowymi bez pisania kodu od zera.
                    <br />
                    <HL>
                        Przykłady: Blogi, strony informacyjne, strony małych firm.
                    </HL>
                </>
            ),
            prosCons: (
                <>
                    <strong>Zalety:</strong>
                    <br />
                    Łatwe do ustawienia i zarządzania treścią.
                    <br />
                    Duży wybór wtyczek i motywów.
                    <br />
                    Nie wymagają wiedzy z zakresu kodowania dla podstawowych stron.
                    <br />
                    <strong>Wady:</strong>
                    <br />
                    Ograniczona możliwość dostosowania bez kodowania.
                    <br />
                    Mogą być wolne przy wielu wtyczkach.
                    <br />
                    Luki w zabezpieczeniach, jeśli nie są aktualizowane.
                </>
            ),
        },
        {
            description: (
                <>
                    <strong>PHP</strong>
                    <br />
                    Skryptowy język po stronie serwera do tworzenia dynamicznej treści
                    internetowej.
                    <br />
                    <HL>Przykłady: Facebook (początkowo), WordPress, wiele stron e-commerce.</HL>
                </>
            ),
            prosCons: (
                <>
                    <strong>Zalety:</strong>
                    <br />
                    Duża społeczność i wiele zasobów.
                    <br />
                    Nadaje się do stron internetowych opartych na bazach danych.
                    <br />
                    Łatwy do wdrożenia na wielu serwerach internetowych.
                    <br />
                    <strong>Wady:</strong>
                    <br />
                    Nie jest idealny do aplikacji działających w czasie rzeczywistym.
                    <br />
                    Może mieć niespójne praktyki kodowania.
                    <br />
                    Bezpieczeństwo może być problemem, jeśli nie jest odpowiednio
                    zarządzane.
                </>
            ),
        },
        {
            description: (
                <>
                    <strong>Node.js</strong>
                    <br />
                    Środowisko uruchomieniowe JavaScript, które umożliwia uruchamianie
                    JavaScript po stronie serwera.
                    <br />
                    <HL>
                        Przykłady: LinkedIn, Netflix, aplikacje czatów w czasie rzeczywistym.
                    </HL>
                </>
            ),
            prosCons: (
                <>
                    <strong>Zalety:</strong>
                    <br />
                    Doskonały do aplikacji działających w czasie rzeczywistym.
                    <br />
                    Używa JavaScript zarówno po stronie front-endu, jak i back-endu.
                    <br />
                    Wysoka wydajność i skalowalność.
                    <br />
                    <strong>Wady:</strong>
                    <br />
                    Może być trudny do nauczenia zaawansowanych koncepcji.
                    <br />
                    Wymaga większej wiedzy z zakresu kodowania.
                    <br />
                    Programowanie asynchroniczne może być złożone.
                </>
            ),
            pb: true,
        },
        {
            description: (
                <>
                    <strong>Inne technologie</strong>
                    <br />
                    Obejmuje inne języki programowania i frameworki, takie jak Python
                    (Django, Flask), Ruby on Rails, Java (Spring).
                    <br />
                    <HL>Przykłady: Aplikacje naukowe, systemy korporacyjne.</HL>
                </>
            ),
            prosCons: (
                <>
                    <strong>Zalety:</strong>
                    <br />
                    Szeroki zakres zastosowań, wiele bibliotek i frameworków.
                    <br />
                    Dobre wsparcie społeczności.
                    <br />
                    Różne poziomy trudności, w zależności od technologii.
                    <br />
                    <strong>Wady:</strong>
                    <br />
                    Wymagają specjalistycznej wiedzy.
                    <br />
                    Mogą mieć strome krzywe uczenia się.
                    <br />
                    Złożoność konfiguracji i wdrażania.
                </>
            ),
        },
    ];


    return <Table columns={columns} data={data} />;
}