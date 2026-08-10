import {observer} from "mobx-react";
import {appStore} from "../stores/appStore.ts";
import './Tools.css';
import {useEffect, useState} from "react";
import {registerAfterRenderFunctions} from "@/after-render.tsx";

export const Tools = observer(() => {
    function fixDanglingWords() {
        const selector = [
            "p", "li", "blockquote", "figcaption",
            "h1", "h2", "h3", "h4", "h5", "h6",
            "td", "th", "caption", "label", "span"
        ].join(",");

        const shortWords = ["i", "a", "w", "o", "u", "z", "do", "na", "po", "od", "za", 'and', 'or', 'but', 'yet', 'do', 'if', 'at', 'in', 'of', 'on', 'the', 'ai'];
        const regex = new RegExp(`\\b(${shortWords.join("|")})\\s`, "gi");

        const walk = (node: Element | ChildNode) => {
            if (node.nodeType === Node.TEXT_NODE) {
                // Sprawdź, czy ten node lub jego rodzic ma klasę .no-auto-nbsp
                let parent = node.parentElement;
                while (parent) {
                    if (parent.classList.contains("no-auto-nbsp")) {
                        return; // STOP: nie zmieniaj tego noda
                    }
                    parent = parent.parentElement;
                }

                if (regex.test(node.textContent!)) {
                    node.textContent = node.textContent!.replace(regex, (_, p1) => `${p1}\u00A0`);
                }
            } else if (node.nodeType === Node.ELEMENT_NODE && !["SCRIPT", "STYLE", "CODE", "PRE"].includes((node as Element).tagName)) {
                node.childNodes.forEach(el => walk(el));
            }
        };

        document.querySelectorAll(selector).forEach(el => walk(el));
    }

    const render = () => {
        const root = document.querySelector('#root');
        if (!root) {
            return;
        }

        if ((appStore.loadingProgress.total === 0 || appStore.loadingProgress.current !== appStore.loadingProgress.total) && !confirm('Still loading, dont wait?')) {
            return;
        }

        const rootHtml = root.innerHTML;

        root.outerHTML = rootHtml;

        fixDanglingWords();

        registerAfterRenderFunctions();
        const script = document.createElement('script');
        script.src = '/paged.polyfill-0.5.0-beta.2.js';
        document.body.appendChild(script);
    };


    const setFont = (font: 'print' | 'ebook') => {
        const fontValue = font === 'print' ? '"Merriweather", serif' : '"Open Sans", sans-serif';
        const monospacedFontValue = font === 'print' ? '"Courier Prime", monospace' : '"Inconsolata", monospace';

        document.documentElement.style.setProperty("--font-family", fontValue);
        document.documentElement.style.setProperty("--monospaced-font-family", monospacedFontValue);
        document.documentElement.style.setProperty("--thin-font-weight", font === 'print' ? '300' : '200');
    }

    useEffect(() => {
        console.log('CHANGED MEDIA', appStore.realMedia);
        document.body.classList.remove('medium-print', 'medium-ebook');
        document.body.classList.add(`medium-${appStore.realMedia}`);
        setFont(appStore.realMedia);
    }, [appStore.realMedia]);

    const [doRender, setDoRender] = useState(false);

    useEffect(() => {
        if (!doRender || (appStore.loadingProgress.total === 0 || appStore.loadingProgress.current !== appStore.loadingProgress.total)) {
            return;
        }
        // appStore.realMedia = 'print';
        setTimeout(render, 1000);
    }, [appStore.loadingProgress]);


    // const switchGrayscale = () => {
    //     body.html style to filter: grayscale(100%);
    //
    //
    // }

    const renderMedia = (media: 'print' | 'ebook') => {
        appStore.realMedia = media;
        setDoRender(true);
        setTimeout(() => {
            render();
        }, 1000);
    }

    return (
        <div className="tools">
            {
                appStore.loadingProgress.current === appStore.loadingProgress.total
                    ? <p>Loading complete.</p>
                    : <p>Loaded: {appStore.loadingProgress.current}/{appStore.loadingProgress.total}</p>
            }
            <hr/>
            {/*<button onClick={render}>RENDER</button>*/}
            <hr/>
            Render as: <br/>
            <button onClick={() => renderMedia('print')}>print</button>
            <button onClick={() => renderMedia('ebook')}>e-book</button>
            {/*<hr/>*/}
            {/*<button onClick={switchGrayscale}>Color / grayscale</button>*/}
            <hr/>
            <button onClick={() => {
                document.querySelector('.fatal-error')!.scrollIntoView({
                    block: 'center',
                });
            }}>Go to next fatal error</button>
            <br/><br/>
            <hr/><br/>
            <button onClick={() => appStore.mode = 'cover'}>Cover generator</button>
        </div>
    );
});
