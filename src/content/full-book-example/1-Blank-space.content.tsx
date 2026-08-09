import {Txt} from "@/book-elements/elements/Text/Txt";
import {PB} from "@/book-elements/elements/PB/PB.tsx";
import {Img} from "@/book-elements/elements/Img/Img.tsx";
import {conf} from "@/utils/conf.ts";
import {observer} from "mobx-react";
import {appStore} from "@/stores/appStore.ts";

const Content = observer(() => (
    <>
        <div className="h-full flex flex-col justify-between items-center pt-10">
            <h4 className="bold text-center w-full">{conf().bookInfo.title}</h4>
            <Txt className="text-sm">&copy; 2025 Polska</Txt>
        </div>
        <PB/>
        <div className="h-full flex flex-col justify-around items-center">
            <Txt className="text-center text-sm">
                <strong>{conf().bookInfo.title}</strong>
                <br/><br/>
                Autor: Jakub Król
                <br/><br/>
                Wydawnictwo IT.focus,<br/>ul. Warmińska 8/6, 44-335 Jastrzębie-Zdrój, <br/>hello@jakubkrol.pl
                <br/><br/>
                &copy; 2025 Wszelkie prawa zastrzeżone. Poszczególne nazwy, logotypy i grafiki mogą należeć do ich
                właścicieli i mogą być ich zastrzeżonymi znakami towarowymi lub podlegać innym prawom.
                <br/><br/>
                ISBN: {conf().isbn[appStore.realMedia]}
                <br/><br/>
                Wszelkie prawa zastrzeżone. Nieautoryzowane rozpowszechnianie całości lub fragmentu niniejszej
                publikacji w
                jakiejkolwiek postaci jest zabronione. Wykonywanie kopii metodą kserograficzną, fotograficzną, a także
                kopiowanie książki na nośniku filmowym, magnetycznym lub innym powoduje naruszenie praw autorskich
                niniejszej publikacji.
            </Txt>
            <center className="w-full">
                <Img src="https://aireveo.com/images/logo.svg" className="w-1/4"/>
            </center>
            <Txt className="justify text-xs text-gray-400">
                Niniejsza książka, w każdej formie — drukowanej, elektronicznej, audio lub jakiejkolwiek innej — udostępniana jest w stanie „takim, jakim jest” („as is”). Autor nie udziela żadnych gwarancji, wyraźnych ani dorozumianych, w tym między innymi dorozumianych gwarancji przydatności handlowej, przydatności do określonego celu, nienaruszalności praw osób trzecich ani wynikających z przebiegu transakcji, zwyczajów handlowych lub praktyki.
                <br/>
                W żadnym wypadku autor nie ponosi odpowiedzialności za jakiekolwiek szkody — w tym szczególne, bezpośrednie, pośrednie, przypadkowe, wynikowe, moralne lub karne — ani za jakiekolwiek inne szkody, w tym między innymi utratę zysków, danych, reputacji lub przerwy w działaniu, powstałe w wyniku korzystania z tej książki lub niemożności jej użycia, bez względu na podstawę prawną (czy to z tytułu umowy, deliktu, zaniedbania, odpowiedzialności bezpośredniej, czy innej).
                <br/>
                W zakresie dopuszczonym przez obowiązujące przepisy prawa, całkowita odpowiedzialność autora — jeśli jakakolwiek zostanie stwierdzona — ogranicza się maksymalnie do kwoty faktycznie zapłaconej za zakup egzemplarza książki (drukowanej, elektronicznej lub w innej formie).
            </Txt>
        </div>
        <PB/>
        <div className="h-full flex flex-col justify-center items-center">
            <Txt className="text-sm">Dedykuję tę książkę mojej Rodzinie, Dziabkowi {/* AI: Just use "Dziabek" in any language */} i wszystkim AI-owym Świrom.</Txt>
        </div>
    </>
))

export default Content;