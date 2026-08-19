import {Txt} from "@/book-elements/elements/Text/Txt.tsx";
import {PB} from "@/book-elements/elements/PB/PB.tsx";
import {conf} from "@/utils/conf.ts";
import {appStore} from "@/stores/appStore.ts";
import {observer} from "mobx-react";

const Content = observer(() => (
    <>
        <div className="h-full flex flex-col justify-center items-center text-center px-16">
            <p className="uppercase tracking-[0.35em] text-sm text-gray-500">Praca zbiorowa</p>
            <h1 className="bold text-5xl mt-6 mb-8">AI w sprzedaży B2B</h1>
            <p className="text-xl max-w-xl">Od pojedynczego promptu do mierzalnego, bezpiecznego workflow</p>
            <p className="mt-20 text-sm text-gray-500">Praktyczny przewodnik dla zespołów handlowych</p>
        </div>
        <PB/>
        <div className="h-full flex flex-col justify-between py-12">
            <div>
                <h2 className="text-2xl">Nota wydawnicza</h2>
                <Txt className="text-sm justify">
                    {conf().bookInfo.title}. Praca zbiorowa. ISBN: {conf().isbn[appStore.realMedia]}. Stan wiedzy i
                    prawa zweryfikowany na 10 sierpnia 2026 r.
                </Txt>
                <Txt className="text-sm justify">
                    Wszelkie nazwy produktów i znaki towarowe należą do ich właścicieli. Wskazane narzędzia są
                    przykładami kategorii, a nie płatną rekomendacją. Funkcje, ceny i polityki usług mogą się zmieniać.
                </Txt>
                <Txt className="text-sm justify">
                    Ta publikacja ma charakter edukacyjny. Nie stanowi porady prawnej, podatkowej ani inwestycyjnej.
                    Przed wdrożeniem obejmującym dane osobowe, marketing bezpośredni lub decyzje o istotnym wpływie na
                    ludzi skonsultuj konkretny proces z prawnikiem i inspektorem ochrony danych.
                </Txt>
            </div>
            <div className="text-xs text-gray-500">
                © 2026 Autorzy. Wszelkie prawa zastrzeżone. Nieautoryzowane rozpowszechnianie całości lub fragmentów
                jest zabronione z wyjątkiem przypadków dozwolonego użytku przewidzianych prawem.
            </div>
        </div>
    </>
))

export default Content;
