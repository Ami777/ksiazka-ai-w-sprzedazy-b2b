import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {Img} from "@/book-elements/elements/Img/Img.tsx";
import {EmptyPage} from "@/book-elements/layout/EmptyPage/EmptyPage.tsx";
import {FullscreenContent} from "@/book-elements/layout/FullscreenContent/FullscreenContent.tsx";
import {AutoQr} from "@/book-elements/elements/AutoQr/AutoQr.tsx";
import {HL} from "@/book-elements/elements/Highlight/HL.tsx";
import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {ForLang} from "@/book-elements/functional/ForLang/ForLang.tsx";
import {Sidenote} from "@/book-elements/elements/Sidenote/Sidenote.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";

const Content = () => (
    <>
        <EmptyPage/>

        <center className="mt-15">
            <Img src="https://aireveo.com/images/logo.svg" className="w-1/3"/>
        </center>
        <Txt className="mt-20">
            Jeżeli potrzebujesz profesjonalnej pomocy przy wdrożeniach oprogramowania i AI, zapraszamy do kontaktu z nami.
            <HL>Wdrażamy AI przynoszące zyski, z możliwością częściowego rozliczenia za efekty!</HL>
        </Txt>
        <center className="my-15">
            <AutoQr
                className="w-1/5"
                id="aireveo"
                url="https://aireveo.com"
            />
        </center>
        <center>
            <Img src="/aireveo.png" className="w-1/2"/>
        </center>

        <ForLang langs={['pl-PL']}>
            <PB/>

            <h4 className="fancy">Szkolenia AI od autora</h4>
            <Txt className="justify">
                Autor książki przeprowadza dedykowane szkolenia (offline i online) z wykorzystania sztucznej
                inteligencji m.in. do <HL>tworzenia oprogramowania, w programowaniu, biznesie i różnych obszarach
                organizacji.</HL>
            </Txt>
            <Txt className="justify">
                Jeżeli chcesz dowiedzieć się więcej, zagłębić się w temat lub rozwiązać konkretne wyzwania - zapraszam
                do kontaktu.
            </Txt>
            <center>
                <AutoQr
                    className="w-1/5"
                    id="linkedin"
                    url="https://www.linkedin.com/in/777jakubkrol/"
                />
            </center>
            <Sidenote>
                <span className="text-left text-xs">
                    Z przyjemnością rekomenduję Jakuba Król (www.jakubkrol.pl), który przeprowadził cykl szkoleń dla naszej firmy z zakresu wykorzystania sztucznej inteligencji w codziennej pracy (AI w codziennej pracy).<br/>
                    Szkolenia były profesjonalne i w pełni dostosowane do naszych potrzeb oraz specyfiki naszych grup szkoleniowych.<br/>
                    Trener Jakub Król wykazał się głęboką wiedzą merytoryczną, a także umiejętnością przekazania jej w sposób zrozumiały i przystępny dla naszych pracowników o różnych poziomach zaawansowania technologicznego. Dzięki indywidualnemu podejściu oraz elastycznemu dostosowywaniu treści, nasi uczestnicy mieli możliwość zdobycia praktycznych umiejętności,
                    które mogą bezpośrednio wykorzystać w swoich codziennych obowiązkach.<br/><br/>
                    Warto docenić zdolność trenera do zaangażowania grupy i tworzenia atmosfery sprzyjającej dyskusjom oraz dzieleniu się spostrzeżeniami. Szkolenia te stanowiły istotny krok w procesie wprowadzania naszej firmy w świat nowych technologii i wzbudziły ogromne zainteresowanie tematyką AI wśród pracowników.<br/><br/>
                    Polecam Pana Jakuba Króla jako eksperta i profesjonalistę w swojej dziedzinie, który z pełnym zaangażowaniem potrafi przekazać wiedzę oraz wesprzeć organizacje w rozwoju ich kompetencji cyfrowych.
                    <br/><br/>
                    - <strong>Bossa.pl - Dom Maklerski Banku Ochrony Środowiska S.A.</strong>
                </span>
            </Sidenote>
        </ForLang>

        <FullscreenContent>
            <div className="absolute bottom-0 left-0 flex flex-row bg-left-bottom bg-contain bg-no-repeat" style={{left: '-100px', backgroundImage: 'url("/jk.png")', backgroundPositionX: '7mm'}}>
                <div className="w-1/2">&nbsp;</div>
                <div className="w-1/2 mt-20 mb-[20mm]" style={{paddingRight: 'var(--pagedjs-margin-right)'}}>
                    <hr className="w-3/4 mx-auto mb-3"/>
                    <Txt className="mb-1">Autor</Txt>
                    <h3>Jakub Król</h3>
                    <Txt className="text-sm justify">
                        Jakub Król jest doświadczonym programistą z ponad 15-letnim doświadczeniem, specjalizującym się
                        w AI. Jest laureatem wielu międzynarodowych nagród związanych z branżą IT, w tym
                        medali na Światowych Targach w Brukseli, Paryżu, Seulu i Warszawie.
                        Kilkukrotny Młody Lider Innowacji Technicznych.
                    </Txt>
                    <Txt className="text-sm justify">
                        Wdrażając AI do organizacji, w tym małych, średnich i dużych firm, JST oraz organizacji
                        pozarządowych, zawsze kieruje się celami biznesowymi i jako cel stawia sobie spełnianie jasno
                        wyznaczonych celów organizacji.
                    </Txt>
                    <div className="flex flex-row justify-around">
                        <div className="w-1/3">
                            <Txt className="m-0 text-center">LinkedIn</Txt>
                            <AutoQr
                                id="linkedin"
                                url="https://www.linkedin.com/in/777jakubkrol/"
                            />
                        </div>
                        <div className="w-1/3">
                            <Txt className="m-0 text-center">WWW</Txt>
                            <AutoQr
                                id="www"
                                url="https://jakubkrol.net"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </FullscreenContent>


        <Chapter>
            <h3>Licencje</h3>
            {/*DO NOT TRANSLATE FROM HERE:*/}
            <Txt className="text-xs text-gray-500">
                Lucide License
                ISC License
            </Txt>

            <Txt className="text-xs text-gray-500">
                Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All
                other copyright (c) for Lucide are held by Lucide Contributors 2022.
            </Txt>

            <Txt className="text-xs text-gray-500">
                Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is
                hereby granted, provided that the above copyright notice and this permission notice appear in all
                copies.
            </Txt>
            {/* TO HERE */}
            <br/><br/>
            <hr/>
            <br/><br/>
            <Txt className="text-xs text-gray-500">
                Niektóre grafy zostały wykonane za pomocą Napkin.AI i podlegają jego regulaminowi oraz regulaminom jego zestawu ikon.
            </Txt>
            <br/><br/>
            <hr/>
            <br/><br/>
            <Txt className="text-xs text-gray-500">
                Poszczególne logotypy lub screeny mogą należeć do ich właścicieli i być ich znakami towarowymi lub znakami
                zastrzeżonymi. Są tutaj wyłącznie w celach informacyjnych.
            </Txt>
        </Chapter>
    </>
)

export default Content;