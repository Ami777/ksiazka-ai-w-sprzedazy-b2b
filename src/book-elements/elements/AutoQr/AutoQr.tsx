import {appStore} from "@/stores/appStore.ts";
import {useEffect, useState} from "react";
import {shortenLink} from "@/utils/shorten-link.ts";
import {Fig} from "@/book-elements/elements/Img/Fig.tsx";
import {observer} from "mobx-react";

export const AutoQr = observer(({url, text, id, className, noShortening, checklist, refInfo}: {
    url?: string,
    text?: string,
    checklist?: string[],
    className?: string,
    noShortening?: boolean,
    id: string,
    refInfo?: string,
}) => {
    // @AI-COMPONENTS-CUT-HERE
    const [shUrl, setShUrl] = useState(noShortening && url ? url : "");
    const [error, setError] = useState("");
    const [force, setForce] = useState(false);
    const [backgroundColor, setBackgroundColor] = useState("");

    useEffect(() => {
        const style = window.getComputedStyle(document.body);
        setBackgroundColor(style.backgroundColor);
    }, [appStore.realMedia]);

    useEffect(() => {
        if (shUrl) {
            return;
        }

        if (!id) {
            return setError('@TODO: Set unique ID!');
        }

        appStore.startLoading(`qr-${id}`);

        shortenLink(
            id,
            {
                url,
                text,
                checklist,
            },
            force,
        )
            .then(url => {
                setShUrl(url)
                setError('')

                setTimeout(() => {
                    appStore.stopLoading(`qr-${id}`);
                }, 100);
            })
            .catch(error => setError(error.message));
    }, [url, text, id, force]);

    if (error) {
        return (
            <div className="fatal-error">
                <h1>ERROR GENERATING QR CODE {id}</h1>
                <div className="text-red-500 text-xl">{error}</div>
                <button className="btn z-40" onClick={() => setForce(true)}>Force overwrite</button>
            </div>
        )
    }

    if (!shUrl || !backgroundColor) {
        return null;
    }

    const rgb2hex = (c: string) => '#' + c.match(/\d+/g)!.map(x => (+x).toString(16).padStart(2, '0')).join('');

    return <Fig
        src={`https://api.qrserver.com/v1/create-qr-code/?size=2000x2000&ecc=M&qzone=3&format=svg&bgcolor=${rgb2hex(backgroundColor).replace('#', '')}&data=${encodeURIComponent(shUrl)}`}
        className={className}
        figCaptionNoHyphens
        screen
    >
        <center>
            <strong><a href={shUrl}>{shUrl.replace('https://', '')}</a></strong>
            {refInfo && <span className="text-xs text-gray-400"><br/>{refInfo}</span>}
        </center>
    </Fig>
});