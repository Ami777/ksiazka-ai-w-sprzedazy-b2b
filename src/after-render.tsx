import {createRoot} from "react-dom/client";
import {StrictMode} from "react";
import {AfterRenderTools} from "@/Tools/AfterRenderTools.tsx";
import {appStore} from "@/stores/appStore.ts";

const addBleedMarks = () => {
    const pages = [...document.querySelectorAll(".pagedjs_pagebox")]; // Znajdź wszystkie strony

    return pages.map((page, index) => {
        // Utwórz element .bleed-mark
        const bleedMark = document.createElement("div");
        const marginMark = document.createElement("div");
        bleedMark.classList.add("bleed-mark");
        bleedMark.classList.add('screen-shot-hide');
        marginMark.classList.add("margin-mark");
        marginMark.classList.add('screen-shot-hide');

        // Sprawdź, czy strona jest parzysta (lewa) czy nieparzysta (prawa)
        const isEvenPage = (index + 1) % 2 === 0;

        // Dodaj odpowiednie klasy CSS
        if (isEvenPage) {
            bleedMark.classList.add("bleed-mark--left"); // Strona lewa
            marginMark.classList.add("margin-mark--left");
        } else {
            bleedMark.classList.add("bleed-mark--right"); // Strona prawa
            marginMark.classList.add("margin-mark--right");
        }

        // Dodaj .bleed-mark do każdej strony
        bleedMark.appendChild(marginMark);
        page.appendChild(bleedMark);


        return bleedMark;
    });
};

export const registerAfterRenderFunctions = () => {
    console.log('registerAfterRenderFunctions');

    (window as unknown as {
        PagedConfig: { after: (flow: { pages: unknown[] }) => void }
    }).PagedConfig.after = (flow) => {
        console.log("after", flow);

        const bleedMarks = addBleedMarks();

        const afterRenderToolsDiv = document.createElement('div');
        afterRenderToolsDiv.id = 'after-render-tools';
        afterRenderToolsDiv.className = 'after-render-tools shadow-xl screen-shot-hide';
        afterRenderToolsDiv.style.position = 'fixed';

        document.body.appendChild(afterRenderToolsDiv);

        createRoot(afterRenderToolsDiv).render(
            <StrictMode>
                <AfterRenderTools pagesCount={flow.pages.length} media={appStore.realMedia}/>
            </StrictMode>,
        );

        window.addEventListener("beforeprint", () => {
            afterRenderToolsDiv.style.display = 'none';
            bleedMarks.forEach(el => el.style.display = 'none');
        });

        window.addEventListener("afterprint", () => {
            afterRenderToolsDiv.style.display = 'block';
            bleedMarks.forEach(el => el.style.display = 'block');
        });

    };
}