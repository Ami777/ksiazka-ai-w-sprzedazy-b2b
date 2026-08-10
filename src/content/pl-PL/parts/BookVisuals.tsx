import {ReactNode} from "react";

export const SourceCaption = ({children}: {children: ReactNode}) => (
    <figcaption className="mt-2 text-xs text-gray-500 hyphens-none!">{children}</figcaption>
)

export const AdoptionBars = () => {
    const rows = [
        {label: 'Używa AI co najmniej raz w tygodniu', value: 88, color: '#123c69'},
        {label: 'Używa AI codziennie', value: 56, color: '#e85d3f'},
    ];

    return (
        <figure className="my-8 break-inside-avoid-page">
            <div className="rounded-xl bg-slate-50 p-6 border border-slate-200">
                <h3 className="mt-0 mb-5 text-xl">AI jest już w warsztacie handlowca</h3>
                {rows.map(row => (
                    <div className="mb-5" key={row.label}>
                        <div className="flex justify-between gap-4 mb-1 text-sm">
                            <span>{row.label}</span><strong>{row.value}%</strong>
                        </div>
                        <div className="h-5 bg-slate-200 rounded-full overflow-hidden">
                            <div className="h-full rounded-full" style={{width: `${row.value}%`, background: row.color}}/>
                        </div>
                    </div>
                ))}
                <p className="text-xs mb-0">Badanie online: 1250 specjalistów sprzedaży B2B z segmentu mid-market i enterprise w sześciu państwach.</p>
            </div>
            <SourceCaption>Źródło: LinkedIn i Ipsos, „ROI of AI”, 2025. Dane deklaratywne; nie dowodzą, że samo użycie AI powoduje lepszy wynik.</SourceCaption>
        </figure>
    )
}

export const WorkflowLoop = () => {
    const steps = [
        ['1', 'Cel', 'Jaka decyzja lub czynność ma się poprawić?'],
        ['2', 'Kontekst', 'Jakie dane, reguły i przykłady są potrzebne?'],
        ['3', 'Wykonanie', 'Co robi AI, co robi automat, co robi człowiek?'],
        ['4', 'Bramka', 'Kto zatwierdza i kiedy system ma się zatrzymać?'],
        ['5', 'Pomiar', 'Czy jakość i ekonomia są lepsze od punktu odniesienia?'],
    ];

    return (
        <figure className="my-8 break-inside-avoid-page">
            <div className="grid grid-cols-5 gap-2">
                {steps.map(([number, title, description]) => (
                    <div key={number} className="rounded-lg p-3 bg-slate-900 text-white min-h-40">
                        <div className="text-3xl font-bold text-orange-300">{number}</div>
                        <h3 className="text-lg mt-2 mb-2 text-white">{title}</h3>
                        <p className="text-xs mb-0 text-left">{description}</p>
                    </div>
                ))}
            </div>
            <SourceCaption>Autorski model wdrożeniowy tej publikacji: cel → kontekst → wykonanie → bramka → pomiar.</SourceCaption>
        </figure>
    )
}

export const EvidenceLadder = () => {
    const items = [
        ['Najmocniejsze', 'Eksperyment z grupą kontrolną i miarą biznesową'],
        ['Mocne', 'Dane przed/po z porównywalnym procesem i stabilnym mianownikiem'],
        ['Pomocnicze', 'Ankieta z opisaną próbą albo case study konkretnej firmy'],
        ['Sygnał', 'Deklaracja autora, demo dostawcy, pojedynczy sukces'],
        ['Hipoteza', 'Opinia, obietnica narzędzia, wynik bez punktu odniesienia'],
    ];
    return (
        <figure className="my-8 break-inside-avoid-page">
            <div className="space-y-2">
                {items.map(([strength, description], index) => (
                    <div key={strength} className="flex items-center rounded-lg border border-slate-200 bg-white p-3" style={{marginLeft: `${index * 5}%`, width: `${100 - index * 10}%`}}>
                        <strong className="w-28 text-sm">{strength}</strong>
                        <span className="text-sm">{description}</span>
                    </div>
                ))}
            </div>
            <SourceCaption>Drabina dowodu używana w tej publikacji. Im niżej, tym ostrożniejszy powinien być język wniosku.</SourceCaption>
        </figure>
    )
}

export const RiskMatrix = () => (
    <figure className="my-8 break-inside-avoid-page">
        <div className="grid grid-cols-3 gap-2 text-sm">
            <div/>
            <strong className="text-center p-2">Niski wpływ błędu</strong>
            <strong className="text-center p-2">Wysoki wpływ błędu</strong>
            <strong className="p-3">Łatwo wykryć</strong>
            <div className="p-3 rounded bg-emerald-100">Automatyzuj po teście: formatowanie, notatki, tagowanie.</div>
            <div className="p-3 rounded bg-amber-100">Wymagaj zatwierdzenia: oferta, rekomendacja, kwalifikacja.</div>
            <strong className="p-3">Trudno wykryć</strong>
            <div className="p-3 rounded bg-amber-100">Próbkuj i audytuj: personalizacja, enrichment, scoring.</div>
            <div className="p-3 rounded bg-red-100">Nie automatyzuj bez mocnych kontroli: zobowiązania, dane wrażliwe, decyzje o prawach ludzi.</div>
        </div>
        <SourceCaption>Macierz autonomii: poziom automatyzacji zależy od wykrywalności i skutku błędu, nie od atrakcyjności demonstracji.</SourceCaption>
    </figure>
)

export const AutonomousAcquisitionFlow = () => {
    const steps = [
        ['1', 'Cel i ICP', 'Jawna konwersja, wykluczenia i priorytety'],
        ['2', 'Odkrycie', 'Konta, sygnały i publiczne źródła'],
        ['3', 'Wiedza', 'Oferta, dowody, reguły i ograniczenia'],
        ['4', 'Kontakt', 'Dozwolony kanał, trafna hipoteza i timing'],
        ['5', 'Dialog', 'Klasyfikacja intencji, odpowiedź i pytania'],
        ['6', 'Pamięć', 'Stan relacji, kontekst i zaplanowany powrót'],
        ['7', 'Konwersja', 'Umówienie rozmowy, kwalifikacja albo CRM'],
        ['8', 'Nadzór', 'Logi, KPI, wyjątki, audyt i kill switch'],
    ];

    return (
        <figure className="my-8 break-inside-avoid-page">
            <div className="grid grid-cols-4 gap-2">
                {steps.map(([number, title, description]) => (
                    <div key={number} className="rounded-lg border border-slate-200 bg-slate-50 p-3 min-h-36">
                        <div className="text-2xl font-bold text-teal-700">{number}</div>
                        <h3 className="text-base mt-1 mb-2">{title}</h3>
                        <p className="text-xs mb-0 text-left">{description}</p>
                    </div>
                ))}
            </div>
            <SourceCaption>Model referencyjny tej publikacji: automatyzacja od celu do konwersji działa w pętli objętej nadzorem, a nie jako liniowa „maszyna do maili”.</SourceCaption>
        </figure>
    )
}
