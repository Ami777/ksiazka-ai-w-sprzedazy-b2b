import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";
import {AutoQr} from "@/book-elements/elements/AutoQr/AutoQr.tsx";

export const AiCrInstallInstructionsPart = () => (
    <Chapter>
        <NumberedList
            items={[
                {
                    title: 'Przygotowanie',
                    description: 'Upewnij się, że masz utworzone repozytorium na GitHubie oraz że jesteś na głównej gałęzi, jeżeli ją zmieniałeś.',
                },
                {
                    title: 'Utworzenie konfiguracji',
                    description: <>
                        Stwórz w swoim projekcie plik o nazwie <HL>.github/workflows/pr_agent.yml</HL>. Uważaj, aby
                        dokładnie skopiować nazwy! Na początku jest ".github" (z kropką), a na końcu "pr_agent.yml" (bez
                        kropki na końcu). W pliku umieść następujący kod:
                        <AiPrompt
                            qr={{id: 'github-workflows-pr_agent-yml'}}
                            title=".github/workflows/pr_agent.yml"
                            prompt={
                                `
on:
  pull_request:
    types: [opened, reopened, ready_for_review]
  issue_comment:
jobs:
  pr_agent_job:
    if: \${{ github.event.sender.type != 'Bot' }}
    runs-on: ubuntu-latest
    permissions:
      issues: write
      pull-requests: write
      contents: write
    name: Run pr agent on every pull request, respond to user comments
    steps:
      - name: PR Agent action step
        id: pragent
        uses: qodo-ai/pr-agent@main
        env:
          OPENAI_KEY: \${{ secrets.OPENAI_KEY }}
          GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}
`
                            }
                        />
                        <Sidenote>
                            Uwaga! Nie przepisuj ani nie kopiuj tego z książki! Skorzystaj z odnośnika obok kodu QR,
                            aby skopiować dokładną zawartość tego pliku, ponieważ spacje mają tu szczególne znaczenie.
                        </Sidenote>
                    </>,
                },
                {
                    title: 'Pobierz klucz API do OpenAI',
                    description: <>
                        Program ten działa wyłącznie z GPT. Musisz zatem wejść na platformę OpenAI i utworzyć nowy klucz.
                        Możesz wybrać restrykcyjny klucz, z dostępem tylko do modeli. Pamiętaj, że Twoje konto musi być
                        odblokowane i zasilone jakąkolwiek kwotą. Nazwij go np. "pr_agent". Skopiuj klucz.
                        <center>
                            <AutoQr
                                id="openai-key"
                                className="w-1/4"
                                url="https://platform.openai.com/settings/organization/api-keys"
                            />
                        </center>
                    </>,
                },
                {
                    title: 'Zapisz klucz na GitHubie',
                    description: <>
                        Zaloguj się na swoje konto na GitHubie i przejdź do projektu, dla którego dodajemy AI code
                        review. Przejdź do <HL>Settings -&gt; Secrets and variables -&gt; Actions -&gt; New repository
                        secret -&gt; Add secret</HL>.<br/>
                        Dodaj pod dokładną nazwą <HL>OPENAI_KEY</HL> swój wcześniej skopiowany klucz API OpenAI.<br/>
                        Zapisz.
                    </>,
                    pb: true,
                },
                {
                    title: 'Scommituj zmiany',
                    description: <>
                        Wróć do edytora kodu. Wyślij wcześniej przygotowany plik na Git. Możesz to zrobić za pomocą
                        narzędzi w edytorze lub za pomocą tych komend:
                        <AiPrompt
                            qr={{id: 'git-commit-push'}}
                            title="Komendy"
                            prompt={
                                `git add .github/workflows/pr_agent.yml
git commit -m "Added pr_agent"
git push origin main
`
                            }
                        />
                    </>,
                },
            ]}
        />

    </Chapter>
);