import {Tools} from "./Tools/Tools.tsx";
import './App.css';
import {ElementType, useEffect, useState} from "react";
import {loadSections, Section} from "@/utils/content-loader.ts";
import {appStore} from "@/stores/appStore.ts";
import {CONFIG} from "@/config/config.ts";
import {conf} from "@/utils/conf.ts";
import {observer} from "mobx-react";
import {CoverGenerator} from "@/CoverGenerator/CoverGenerator.tsx";

const App = observer(() => {
    const [sections, setSections] = useState<Section[]>([]);
    const [spine, setSpine] = useState<Section>();
    const [backCover, setBackCover] = useState<Section>();

    useEffect(() => {
        document.querySelector('html')!.lang = CONFIG.lang;
        loadSections(CONFIG.lang).then(({texts, sections, spine: newSpine, backCover: newBackCover}) => {
            appStore.texts = texts;
            setSections(sections);
            setSpine(newSpine);
            setBackCover(newBackCover);
        });
    }, [appStore.realMedia]);

    useEffect(() => {
        document.title = `(${CONFIG.lang} - ${appStore.realMedia}) ${conf().bookInfo.title} - ${conf().isbn[appStore.realMedia]}`;
    }, [appStore.realMedia]);

    if (sections.length === 0 || !spine || !backCover) {
        return <p>Loading book in language {CONFIG.lang}...</p>;
    }

    return (
        <>
            <Tools/>

            {
                appStore.mode === 'cover'
                    ? <CoverGenerator frontCover={sections[0]} spine={spine} backCover={backCover}/>
                    : sections.map((section) => {
                        const Component = section.content as ElementType;
                        return (
                            <Component key={section.index}/>
                        )
                    })
            }
        </>
    );
});

export default App
