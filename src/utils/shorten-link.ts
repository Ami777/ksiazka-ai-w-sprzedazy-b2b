// interface AddLinkOptions {
//     apiKey: string;
//     shortId: string;
//     data: {
//         url?: string;
//         text?: string;
//     };
//     overwrite?: boolean;
//     baseUrl?: string; // opcjonalny bazowy URL, domyślnie bieżący
// }
//
// interface CacheItem {
//     shortId: string;
//     type: 'url' | 'note';
//     fullUrl: string;
//     timestamp: number; // mogę dodać timestamp do ewentualnego późniejszego czyszczenia
// }


export async function shortenLink(shortId: string, data: {
    url?: string;
    text?: string;
    checklist?: string[];
}, overwrite = false, apiEndpoint = "/_add.php") {
    const apiKey = import.meta.env.VITE_SHORT_LINK_API_KEY;

    // Walidacja danych wejściowych
    if (!apiKey || !shortId) {
        throw new Error("API key and shortId are required");
    }

    shortId = import.meta.env.VITE_SHORT_LINK_PREFIX + shortId;

    if (!data || (!data.url && !data.text && !data.checklist)) {
        throw new Error("Either URL, text or checklist must be provided");
    }

    // Przygotowanie baseUrl (domena bieżącej strony)
    const baseUrl = `https://link.jakubkrol.net`;
    const fullShortUrl = `${baseUrl}/${shortId}`;

    // Próba pobrania z cache
    const cacheKey = `shorten_cache_${shortId}`;
    const cachedData = localStorage.getItem(cacheKey);

    if (cachedData) {
        try {
            const parsedCache = JSON.parse(cachedData);
            // Jeśli mamy dokładnie te same dane w cache, zwróć od razu
            if ((data.url && parsedCache.url === data.url) ||
                (data.text && parsedCache.text === data.text) ||
                (data.checklist && JSON.stringify(data.checklist) === JSON.stringify(parsedCache.checklist))) {
                return fullShortUrl;
            }
        } catch (e) {
            // Ignoruj błędy parsowania cache i kontynuuj z API
            console.warn("Cache parsing error:", e);
        }
    }

    try {
        // Przygotuj dane do wysłania
        const requestData: Record<string, unknown> = {
            key: apiKey,
            short_id: shortId,
            overwrite: overwrite
        };

        // Dodaj właściwe dane zależnie od typu
        if (data.url) {
            requestData.url = data.url;
        } else if (data.checklist) {
            requestData.checklist = data.checklist;
        } else {
            requestData.text = data.text;
        }

        const response = await fetch(`${baseUrl}${apiEndpoint}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(requestData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || `HTTP error! Status: ${response.status}`);
        }

        // Sukces - zapisz w cache
        if (result.success) {
            const cacheObject = {
                shortId: shortId,
                type: result.type,
                ...(data.url ? { url: data.url } :
                    data.checklist ? { checklist: data.checklist } :
                        { text: data.text }),
                timestamp: Date.now()
            };

            localStorage.setItem(cacheKey, JSON.stringify(cacheObject));
            return fullShortUrl;
        } else {
            throw new Error("Unknown API error");
        }
    } catch (error) {
        // Przekaż dalej komunikat błędu z API lub ogólny błąd
        if ((error as Error).message) {
            throw error;
        } else {
            throw new Error("Failed to shorten link");
        }
    }
}
