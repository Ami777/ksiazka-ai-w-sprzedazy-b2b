export const CONFIG = {
    lang: 'pl-PL',

    byLang: {
        'pl-PL': {
            bookInfo: {
                title: 'Sztuka Inteligentnej Sprzedaży - praktyczny przewodnik po AI',
                description: 'Przewodnik odpowiada na najważniejsze pytania dotyczące wykorzystania sztucznej inteligencji w sprzedaży. Ta książka jest przeznaczona dla wszystkich osób, które profesjonalnie zajmują się handlem i sprzedażą. Szczególnie polecana jest dyrektorom handlowym, ale również każdemu, kto chce wykorzystać AI w swoich procesach. Książka została napisana przez kilka osób, z których każda wnosi praktyczne spojrzenie, wiedzę i konkretne wskazówki do wdrożeń.',
                infoForAi: 'Zawsze używaj komponentu AiPrompt, aby pokazać przykładowy prompt.',
            },
            isbn: {
                print: '000-000-00000-0-1',
                ebook: '000-000-00000-0-2',
            },
            additionalGuidelinesForEditor:
                `- Wszystkie zdania powinny kończyć się kropką, nawet te w krótkich wypunktowaniach
- We wszystkich tytułach, które nie posiadają pytajnika lub wykrzyknika nigdy nie powinno być na końcu kropki
- Zwroty grzecznościowe "Ty", "Cię", "Ciebie", "Pana" powinny być pisane wielką literą`,
            screens: {
                print: [],
                ebook: [1, 6, 7, 8, 9, 13, 23, 52, 107, 134],
            }
        },
    } as Record<string, {
        bookInfo: {
            title: string;
            description: string;
            infoForAi: string;
        };
        screens: {
            print: number[];
            ebook: number[];
        };
        isbn: {
            print: string;
            ebook: string;
        };
        additionalGuidelinesForEditor?: string;
    }>,
};