export const CONFIG = {
    lang: 'pl-PL',

    byLang: {
        'pl-PL': {
            bookInfo: {
                title: 'AI w sprzedaży B2B',
                description: 'Praktyczna publikacja o projektowaniu, mierzeniu i bezpiecznym wdrażaniu AI w sprzedaży B2B.',
                infoForAi: 'Zawsze używaj komponentu AiPrompt, aby pokazać przykładowy prompt, i dodawaj mu krótki, unikalny identyfikator QR bez prefiksu publikacji.',
            },
            isbn: {
                print: '000-000-000',
                ebook: '000-000-000',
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
