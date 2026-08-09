## PowerShell i komendy

Nie używaj `powershell.exe`. Preferuj `pwsh.exe` (PS 7+) zamiast `powershell.exe` (PS 5.1), jeśli jest obecny — PS 7+ domyślnie używa UTF-8 dla poleceń cmdlet i całkowicie rozwiązuje to problem kodowania UTF8 i mojibake.

## Współbieżne wywołania narzędzi agenta

Gdy wiele zagnieżdżonych wywołań narzędzi potrzebnych na bieżącym etapie jest
już znanych, wzajemnie niezależnych i bezpiecznych do uruchomienia bez
określonej kolejności, zgody użytkownika ani konfliktów współdzielonego stanu,
uruchom małą, ograniczoną grupę współbieżnie w jednym wywołaniu `exec`.
Preferuj `Promise.allSettled(...)`, gdy częściowe wyniki są użyteczne; sprawdź
każdy zakończony wynik i jawnie obsłuż odrzucenia oraz ucięte rezultaty.
Używaj `Promise.all(...)` tylko wtedy, gdy dowolna porażka powinna przerwać
całą grupę. Prace adaptacyjne, wymagające zgody, polegające na czekaniu,
potencjalnie konfliktowe albo zmieniające stan prowadź sekwencyjnie, chyba że
kontrakt narzędzia jawnie gwarantuje bezpieczeństwo równoległe. Nie rozszerzaj
zakresu zadania tylko dlatego, że współbieżność jest dostępna.

Zewnętrzna wartość `// @exec max_output_tokens` jest wspólnym budżetem dla
połączonego wyniku `exec`. Utrzymuj małe grupy, żądaj wąskich pól lub zakresów,
używaj limitów wyniku właściwych dla zagnieżdżonych narzędzi, jeżeli są
dostępne, i ustawiaj zewnętrzny budżet świadomie. Jeżeli materiał dowodowy
został ucięty, odzyskaj wyłącznie brakujący fragment przez wąski odczyt
uzupełniający.

## Język

- Pliki instrukcyjne dla agentów mogą być po polsku.
- Kod, nazwy zmiennych, nazwy funkcji, komentarze techniczne w kodzie i nazwy commitów powinny być po angielsku.
- Język książki to j. polski.