import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";
import {Img} from "@/book-elements/elements/Img/Img";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

export const AiCrUseInstructionsPart = () => (
    <Chapter>
        <h3>AI bierze się do pracy - jak działa AI CR</h3>

        <NumberedList
            items={[
                {
                    title: 'Odpowiednie wykorzystanie gałęzi Git',
                    description: <>
                        Przed jakąkolwiek zmianą w Twoim kodzie, przejdź na inną gałąź. Dobrym punktem wyjściowym jest
                        nazwanie jej "feat/" dla nowych funkcji lub "fix/" dla poprawek, następnie napisanie z
                        myślnikami i bez znaków specjalnych krótkiego opisu, co będziesz robił. Przykład poprawnych nazw
                        gałęzi
                        to <HL>feat/New-user-interface</HL> i <HL>fix/Better-screen-fit-on-tablet</HL>. <br/><br/>
                        Jak to zrobić? Przykładowo w VS Code: <br/>
                        <center><Img src="/scm-create-branch.png" className="w-full"/></center>
                        <PB/>
                        Lub za pomocą linii komend:
                        <AiPrompt
                            qr={{id: 'git-new-branch'}}
                            title="Komenda"
                            prompt={`git checkout -b "feat/New-user-interface"`}
                        />
                    </>,
                },
                {
                    title: 'Pull Request',
                    description: <>
                        Kiedy Ty i/lub AI skończycie jakiekolwiek zmiany, czyli nową funkcjonalność lub poprawki,
                        scommituj zmiany i wypchnij je na repozytorium (jeżeli nie wiesz, o czym piszę, to wróć do
                        dodatkowych materiałów z podstaw Gita!). <br/>
                        Następnie przejdź do GitHuba i utwórz nowy Pull Request. Zrobisz to z zakładki "Pull requests".
                        Kliknij tam przycisk "New pull request". <br/>
                        <center><Img src="/create-pr.png" className="w-1/2"/></center>
                        Po lewej wybierz gałąź główną, a po prawej tę nową. Następnie kliknij, aby utworzyć nowy pull
                        request.
                    </>,
                    pb: true,
                },
                {
                    title: 'Zrób sobie kawkę',
                    description: 'W końcu - koniec Twojej roboty, a początek tej dla LLMa! Nie wychodź z widoku nowego pull requesta. Daj AI kilka minut - w zależności od ilości zmian, wykonanie wszystkich czynności może chwilę potrwać.',
                },
                {
                    title: 'Zobacz, co warto poprawić i skopiuj to',
                    description: <>
                        Po jakiejś chwili powinien się pojawić <HL>PR Code Suggestions</HL>. Czasami jest pusty - to
                        super, oznacza to, że nie ma nic do poprawy. Jeżeli jednak jest tak jak na screenie, kliknij
                        na kropki w prawym górnym rogu i wybierz Edit. <br/>
                        <center><Img src="/pr-code-suggestions.png" className="w-full"/></center>
                        Skopiuj cały kod, który się pojawi.
                    </>,
                },
                {
                    title: "Daj AI poprawić to, co AI sprawdziło AI'owi",
                    description: 'Wiem, brzmi jak masło maślane, ale to, co właśnie skopiowałeś, jest idealnym, gotowym promptem dla Twojego głównego AI! Po prostu wklej cały skopiowany wcześniej kod i niech poprawia.',
                    pb: true,
                },
                {
                    title: 'Pętla...',
                    description: <>
                        Teraz po poprawkach znów scommituj i wypchnij kod. <HL>Nie musisz już robić nowego pull requesta
                        - sam się zaktualizuje.</HL> Za jakiś czas AI powinno zauważyć zmiany i się do nich odnieść.
                        Kontynuuj tę pętlę, aż będzie idealnie.
                        <Sidenote>
                            Jeżeli po chwili nie otrzymasz następnego code review, to napisz na GitHubie w swoim pull
                            requeście komentarz <HL>/improve</HL>.<br/>
                            Chwilę później rozpocznie się ponownie proces weryfikacji.
                        </Sidenote>
                    </>,
                },
                {
                    title: 'Na koniec',
                    description: 'Jeżeli wszystko jest już ok i nie ma nic do poprawy - kliknij na przycisk potwierdzający mergowanie. Nowy kod zostanie zaakceptowany i dodany do głównej gałęzi. Pamiętaj, aby teraz w edytorze kodu przejść do głównej gałęzi i pobrać zmiany (git pull).',
                },
            ]}
        />

    </Chapter>
)