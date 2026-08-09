import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {AiWithVcsSupportTable} from "./AiWithVcsSupportTable.tsx";
import {AutoQr} from "@/book-elements/elements/AutoQr/AutoQr.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

export const GitUsagePart = () => (
    <Chapter>
        <h3 className="toc">Narzędzia AI wspierające Gita</h3>

        <Txt className="justify">Oto przykładowa lista narzędzi AI do generowania kodu, które integrują się bezpośrednio z Gitem.</Txt>

        <AiWithVcsSupportTable/>

        <PB/>

        <h3 className="toc">Jak korzystać z GitHuba i Gita</h3>

        <Txt className="justify">
            Jeżeli kodujesz z użyciem jednego z narzędzi AI, które działają jako wtyczka do edytora kodu lub jako osobny edytor kodu, to istnieje duża szansa, że używasz VSCode (lub czegoś, co jest na nim bazowane, np. Cursor). Zgadłem?
        </Txt>

        <Txt className="justify">
            Poniżej znajdziesz doskonałe materiały, które pokażą Ci, jak w VSCode zacząć używać VCS, konkretniej Gita, a jeszcze konkretniej GitHub. Koniecznie się z nimi zapoznaj.
        </Txt>

        <div>

            <div className="flex flex-row justify-around">
                <div className="w-1/6">
                    <Txt className="m-0 text-center text-sm">Film wprowadzający</Txt>
                </div>
                <div className="w-1/6">
                    <Txt className="m-0 text-center text-sm">Pełen tutorial</Txt>
                </div>
            </div>
            <div className="flex flex-row justify-around">
                <div className="w-1/6">
                    <AutoQr
                        id="git-vscoode-video"
                        url="https://www.youtube.com/watch?v=i_23KUAEtUM"
                    />
                </div>
                <div className="w-1/6">
                    <AutoQr
                        id="git-vscode"
                        url="https://code.visualstudio.com/docs/sourcecontrol/overview"
                    />
                </div>
            </div>
        </div>

        <Txt className="justify">
            Jeżeli chcesz w pełni wykorzystać możliwości, jakie daje GitHub i Git, to warto lepiej poznać te narzędzia. Dzięki temu będziesz wiedzieć, jak cofnąć zmiany, podglądać je, usuwać szybko błędy itd. Chociaż nie jest to wymagane do podstawowego działania z VCS, to jednak może Ci kiedyś ocalić życie (albo projekt)!
            Wtedy wróć tu i zeskanuj poniższe kody z dodatkowymi materiałami.
        </Txt>

        <div>

            <div className="flex flex-row justify-around">
                <div className="w-1/6">
                    <Txt className="m-0 text-center text-sm">Podstawy Git</Txt>
                </div>
                <div className="w-1/6">
                    <Txt className="m-0 text-center text-sm">Podstawy GitHub</Txt>
                </div>
                <div className="w-1/6">
                    <Txt className="m-0 text-center text-sm">Interaktywny kurs Git+GitHub</Txt>
                </div>
            </div>
            <div className="flex flex-row justify-around">
                <div className="w-1/6">
                    <AutoQr
                        id="git-basics"
                        url="https://docs.github.com/en/get-started/git-basics"
                    />
                </div>
                <div className="w-1/6">
                    <AutoQr
                        id="using-github"
                        url="https://docs.github.com/en/get-started/using-github"
                    />
                </div>
                <div className="w-1/6">
                    <AutoQr
                        id="skills-github"
                        url="https://skills.github.com/"
                    />
                </div>
            </div>
        </div>
    </Chapter>
)