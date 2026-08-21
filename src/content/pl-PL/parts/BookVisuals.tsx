import {ReactNode} from "react";

export const SourceCaption = ({children}: {children: ReactNode}) => (
    <figcaption className="mt-2 text-xs text-gray-500 hyphens-none!">{children}</figcaption>
)

type FlowActor = 'Człowiek' | 'AI' | 'Automat' | 'Klient' | 'System';

type FlowStep = {
    actor: FlowActor,
    title: string,
    description: string,
};

const actorStyles: Record<FlowActor, {background: string, color: string}> = {
    Człowiek: {background: '#fff1e8', color: '#9a3412'},
    AI: {background: '#ede9fe', color: '#5b21b6'},
    Automat: {background: '#e0f2fe', color: '#075985'},
    Klient: {background: '#ecfdf5', color: '#047857'},
    System: {background: '#f1f5f9', color: '#334155'},
};

export const FlowDiagram = ({steps, caption}: {steps: FlowStep[], caption: ReactNode}) => (
    <figure className="my-6 break-inside-avoid-page">
        <div
            className="grid gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4"
            style={{gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))`}}
        >
            {steps.map((step, index) => (
                <div key={`${step.actor}-${step.title}`} className="relative min-h-32 rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
                    <div className="mb-2 flex items-center justify-between gap-2">
                        <span
                            className="rounded-full px-2 py-1 text-[0.65rem] font-bold uppercase tracking-wide"
                            style={actorStyles[step.actor]}
                        >
                            {step.actor}
                        </span>
                        <span className="text-sm font-bold text-slate-400">{index + 1}</span>
                    </div>
                    <h3 className="mt-0 mb-1 text-sm leading-tight">{step.title}</h3>
                    <p className="mb-0 text-left text-xs leading-snug">{step.description}</p>
                    {index < steps.length - 1 && (
                        <span className="absolute -right-3 top-1/2 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-slate-800 text-xs text-white">
                            →
                        </span>
                    )}
                </div>
            ))}
        </div>
        <SourceCaption>{caption}</SourceCaption>
    </figure>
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
                <p className="text-xs mb-0">Badanie internetowe: 1250 specjalistów sprzedaży B2B ze średnich i dużych firm w sześciu państwach.</p>
            </div>
            <SourceCaption>Źródło: LinkedIn i Ipsos, „ROI of AI”, 2025. Dane deklaratywne; nie dowodzą, że samo użycie AI powoduje lepszy wynik.</SourceCaption>
        </figure>
    )
}

export const SalesTimeSplit = () => (
    <figure className="my-8 break-inside-avoid-page">
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
            <h3 className="mt-0 mb-5 text-xl">Sprzedaż zajmuje 28% tygodnia</h3>
            <div className="flex h-20 overflow-hidden rounded-xl border border-amber-200 bg-white text-center text-sm font-bold">
                <div className="flex flex-col items-center justify-center bg-slate-900 px-3 text-white" style={{width: '28%'}}>
                    <span className="text-2xl text-amber-300">28%</span>
                    <span>sprzedaż</span>
                </div>
                <div className="flex flex-1 flex-col items-center justify-center px-3 text-slate-700">
                    <span className="text-2xl">72%</span>
                    <span>pozostałe zadania</span>
                </div>
            </div>
            <p className="mt-4 mb-0 text-left text-sm">
                Pozostałe 72% nie jest jednym zadaniem ani gotową pulą do automatyzacji. Najpierw trzeba zmierzyć,
                które czynności zabierają czas i jaki mają wpływ na wynik sprzedaży.
            </p>
        </div>
        <SourceCaption>
            Źródło: Salesforce, „State of Sales”, 5. edycja, 2023. Dane deklaratywne; wynik nie oznacza, że pozostałe zadania są zbędne.
        </SourceCaption>
    </figure>
)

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
            <SourceCaption>Praktyczna pętla wdrożenia: cel → kontekst → wykonanie → bramka → pomiar.</SourceCaption>
        </figure>
    )
}

export const ExperimentCycle = () => {
    const steps = [
        ['1', 'Problem', 'Wskaż jedną przeszkodę w pracy zespołu.'],
        ['2', 'Przypuszczenie', 'Zapisz, co powinno się zmienić i dlaczego.'],
        ['3', 'Mała próba', 'Sprawdź pomysł na ograniczonej grupie przypadków.'],
        ['4', 'Ocena', 'Porównaj wynik z dotychczasowym sposobem pracy.'],
        ['5', 'Decyzja', 'Rozwiń, popraw albo zakończ próbę.'],
    ];

    return (
        <figure className="my-8 break-inside-avoid-page">
            <div className="rounded-xl border border-fuchsia-200 bg-fuchsia-50 p-5">
                <div className="grid grid-cols-5 gap-3">
                    {steps.map(([number, title, description], index) => (
                        <div key={number} className="relative rounded-lg bg-white p-3 shadow-sm">
                            <div className="text-sm font-bold text-fuchsia-800">Krok {number}</div>
                            <h3 className="mt-1 mb-2 text-base">{title}</h3>
                            <p className="mb-0 text-left text-xs">{description}</p>
                            {index < steps.length - 1 && <span className="absolute -right-3 top-1/2 text-fuchsia-700">→</span>}
                        </div>
                    ))}
                </div>
            </div>
            <SourceCaption>Cykl próby: problem → przypuszczenie → mała próba → ocena → decyzja.</SourceCaption>
        </figure>
    )
}

export const ProcessOverview = () => {
    const steps = [
        ['1', 'Sytuacja', 'Co dziś zabiera czas albo obniża jakość?'],
        ['2', 'Dane wejściowe', 'Jakich informacji potrzebują człowiek i AI?'],
        ['3', 'Praca', 'Które kroki wykonuje człowiek, a które system?'],
        ['4', 'Kontrola', 'Kto sprawdza wynik i kiedy zatrzymuje proces?'],
        ['5', 'Wynik', 'Po czym poznamy, że nowy sposób działa lepiej?'],
    ];

    return (
        <figure className="my-8 break-inside-avoid-page">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                <div className="grid grid-cols-5 gap-2">
                    {steps.map(([number, title, description]) => (
                        <div key={number} className="rounded-lg border border-emerald-200 bg-white p-3 min-h-36">
                            <div className="text-2xl font-bold text-emerald-800">{number}</div>
                            <h3 className="mt-1 mb-2 text-base">{title}</h3>
                            <p className="mb-0 text-left text-xs">{description}</p>
                        </div>
                    ))}
                </div>
            </div>
            <SourceCaption>Każdy proces w tym rozdziale opisuje tę samą drogę: od problemu do mierzalnego wyniku.</SourceCaption>
        </figure>
    )
}

export const ImplementationPath = () => {
    const stages = [
        ['Przed zmianą', 'Jak zespół pracował i gdzie tracił czas lub jakość?'],
        ['Zmiana', 'Jak podzielono pracę między AI, automat i człowieka?'],
        ['Kontrola', 'Jak sprawdzano błędy, źródła i wyjątki?'],
        ['Wynik', 'Co zmierzono, w jakim czasie i na jakiej grupie?'],
        ['Wniosek', 'Co można przenieść do innej firmy, a czego nie?'],
    ];

    return (
        <figure className="my-8 break-inside-avoid-page">
            <div className="space-y-2 rounded-xl border border-blue-200 bg-blue-50 p-5">
                {stages.map(([title, description], index) => (
                    <div key={title} className="grid grid-cols-[2rem_10rem_1fr] items-center gap-3 rounded-lg bg-white p-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-800 text-sm font-bold text-white">{index + 1}</span>
                        <strong>{title}</strong>
                        <span className="text-sm">{description}</span>
                    </div>
                ))}
            </div>
            <SourceCaption>Pięć pytań porządkujących opis wdrożenia i jego wynik.</SourceCaption>
        </figure>
    )
}

export const EvidenceLadder = () => {
    const items = [
        ['Najmocniejsze', 'Eksperyment z grupą kontrolną i miarą biznesową'],
        ['Mocne', 'Dane przed/po z porównywalnym procesem i stabilnym mianownikiem'],
        ['Pomocnicze', 'Ankieta z opisaną próbą albo studium przypadku konkretnej firmy'],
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
            <SourceCaption>Im słabszy dowód, tym ostrożniejszy wniosek i mniejsza skala decyzji.</SourceCaption>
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
            <div className="p-3 rounded bg-amber-100">Sprawdzaj próbkę: personalizacja, wzbogacanie danych, ocena punktowa.</div>
            <div className="p-3 rounded bg-red-100">Nie automatyzuj bez mocnych kontroli: zobowiązania, dane wrażliwe, decyzje o prawach ludzi.</div>
        </div>
        <SourceCaption>Macierz autonomii: poziom automatyzacji zależy od wykrywalności i skutku błędu, nie od atrakcyjności demonstracji.</SourceCaption>
    </figure>
)

export const AutonomousAcquisitionFlow = () => {
    const steps = [
        ['1', 'Cel i profil klienta', 'Jawny oczekiwany wynik, wykluczenia i priorytety'],
        ['2', 'Odkrycie', 'Konta, sygnały i publiczne źródła'],
        ['3', 'Wiedza', 'Oferta, dowody, reguły i ograniczenia'],
        ['4', 'Kontakt', 'Dozwolony kanał, trafna hipoteza i moment'],
        ['5', 'Dialog', 'Klasyfikacja intencji, odpowiedź i pytania'],
        ['6', 'Pamięć', 'Stan relacji, kontekst i zaplanowany powrót'],
        ['7', 'Konwersja', 'Umówienie rozmowy, kwalifikacja albo CRM'],
        ['8', 'Nadzór', 'Dziennik zdarzeń, mierniki, wyjątki, audyt i wyłącznik awaryjny'],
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
            <SourceCaption>Automatyzacja od celu do konwersji działa w pętli objętej nadzorem, a nie jako liniowa „maszyna do maili”.</SourceCaption>
        </figure>
    )
}
