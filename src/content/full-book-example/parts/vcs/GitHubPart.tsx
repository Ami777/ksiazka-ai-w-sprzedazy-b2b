import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Img} from "@/book-elements/elements/Img/Img.tsx";
import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {AutoQr} from "@/book-elements/elements/AutoQr/AutoQr.tsx";
import {Tips} from "@/book-elements/elements/Tips/Tips.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";

export const GitHubPart = () => (
    <Chapter>
        <h2 className="toc">
            <Img src="/gh.png" className="w-1/6 inline-block"/>
            {' '}
            GitHub
        </h2>



        <Txt className="justify">
            GitHub.com stał się standardem de-facto, jeśli chodzi o przechowywanie kodu. Wynika to z wielu zalet, dlatego zachęcam również Ciebie do jego użycia!
        </Txt>

        <center>
            <AutoQr
                id="github"
                url="https://github.com/"
                className="w-1/5"
            />
        </center>

        <Txt className="justify">
            Lista jego zalet jest bardzo długa. Oto kilka najważniejszych:
        </Txt>

        <Tips
            title="Dlaczego GitHub?"
            tips={[
                'Prostota użycia: GitHub oferuje intuicyjny interfejs użytkownika, który ułatwia zarządzanie repozytoriami Git, nawet dla początkujących. Operacje takie jak commitowanie, tworzenie gałęzi i scalanie są proste do zrozumienia i wykonania.',
                'Darmowy dla publicznych i prywatnych repozytoriów: GitHub oferuje darmowe plany, które pozwalają na tworzenie zarówno publicznych, jak i prywatnych repozytoriów. To oznacza, że możesz przechowywać swój kod w bezpiecznym miejscu bez ponoszenia kosztów, zwłaszcza gdy pracujesz nad projektami osobistymi lub się uczysz.',
                'Prywatne repozytoria: Możliwość posiadania prywatnych repozytoriów jest kluczowa, jeśli nie chcesz udostępniać kodu publicznie. Możesz pracować nad projektami, które są poufne lub zawierają wrażliwe informacje.',
                'Bogactwo funkcji: GitHub oferuje wiele dodatkowych funkcji, takich jak śledzenie problemów (issue tracking), zarządzanie projektami (GitHub Projects), automatyzacja (GitHub Actions) i recenzje kodu (code reviews). Te narzędzia pomagają w organizacji pracy i poprawie jakości kodu.',
                'Profesjonalizm: GitHub to standard w branży IT. Korzystanie z GitHub pokazuje, że traktujesz kodowanie poważnie i znasz narzędzia używane przez profesjonalistów.',
                'Zaufanie dużych firm: GitHub jest używany przez największe firmy technologiczne na świecie, co świadczy o jego niezawodności i skalowalności. To oznacza, że możesz być pewien, że GitHub jest w stanie obsłużyć nawet bardzo duże projekty.',
                'Integracja z innymi narzędziami: GitHub integruje się z wieloma innymi narzędziami i platformami, takimi jak narzędzia do automatyzacji (CI/CD), narzędzia do zarządzania projektami, edytory kodu i AI. To ułatwia pracę i zwiększa produktywność.',
                'Łatwość udostępniania kodu: GitHub ułatwia udostępnianie kodu innym programistom. Możesz zapraszać współpracowników do swojego repozytorium, dzielić się kodem za pomocą linków i publikować projekty open source.',
                'Dokumentacja i materiały edukacyjne: GitHub oferuje bogatą dokumentację i materiały edukacyjne, które pomagają w nauce Git i GitHub. Możesz znaleźć przewodniki, tutoriale i przykłady użycia, które ułatwiają rozpoczęcie pracy.',
            ]}
        />

        <Txt className="justify">
            Tak więc nie ma na co czekać. Jeżeli jeszcze tego nie zrobiłeś, załóż konto!
        </Txt>

        <Sidenote>
            Kiedy zakładasz nowy projekt w GitHubie i nie chcesz, aby każdy go widział, upewnij się, że w pierwszym kroku zaznaczasz <HL>prywatne repozytorium</HL>.
        </Sidenote>


    </Chapter>
)