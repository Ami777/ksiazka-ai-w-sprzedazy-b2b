import {conf} from "@/utils/conf.ts";
import {CONFIG} from "@/config/config.ts";
import {sleep} from "openai/core";

export const ScreenshotsTool = ({media}: { media: 'print' | 'ebook' }) => {
    async function captureWidgetScreenshot(page: number, stream: MediaStream) {
        const widget = document.querySelectorAll('.pagedjs_pagebox')[page - 1] as HTMLDivElement;

        widget.scrollIntoView({behavior: "instant", block: "center"});

        await new Promise(r => setTimeout(r, 300));

        const rect = widget.getBoundingClientRect();

        const video = document.createElement("video");
        video.srcObject = stream;
        await video.play();

        await new Promise(r => setTimeout(r, 500)); // zbuforuj

        const fullCanvas = document.createElement("canvas");
        fullCanvas.width = video.videoWidth;
        fullCanvas.height = video.videoHeight;
        const ctx = fullCanvas.getContext("2d")!;
        ctx.drawImage(video, 0, 0, fullCanvas.width, fullCanvas.height);

        const scaleX = video.videoWidth / window.innerWidth;
        const scaleY = video.videoHeight / window.innerHeight;

        const cropX = rect.left * scaleX;
        const cropY = rect.top * scaleY;
        const cropWidth = rect.width * scaleX;
        const cropHeight = rect.height * scaleY;

        const croppedCanvas = document.createElement("canvas");
        croppedCanvas.width = cropWidth;
        croppedCanvas.height = cropHeight;
        const croppedCtx = croppedCanvas.getContext("2d")!;

        croppedCtx.drawImage(
            fullCanvas,
            cropX, cropY, cropWidth, cropHeight,
            0, 0, cropWidth, cropHeight
        );

        croppedCanvas.toBlob(blob => {
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob as Blob);
            link.download = `${CONFIG.lang}-p-${page}-${conf().bookInfo.title.substring(0, 10)}.png`;
            link.click();
        });
    }

    const captureAllScreenshots = async () => {
        const pages = conf().screens[media];

        const stream = await navigator.mediaDevices.getDisplayMedia({
            video: {mediaSource: "screen"},
            selfBrowserSurface: "include"
        } as unknown as MediaStreamConstraints);

        const zoom = document.body.style.zoom || '100%';
        document.body.style.zoom = '80%';

        const originalDisplay: string[] = [];

        const elementsToHide = [...document.querySelectorAll('.screen-shot-hide')] as HTMLDivElement[];
        elementsToHide.forEach(el => {
            originalDisplay.push(el.style.display);
            el.style.display = 'none';
        });

        try {

            for (const page of pages) {
                console.log('Screen shoting page', page);
                await captureWidgetScreenshot(page, stream);
                await sleep(500);
            }

            alert('All done!');

        } finally {
            stream.getTracks().forEach(track => track.stop());

            elementsToHide.forEach((el, i) => {
                el.style.display = originalDisplay[i];
            });
            document.body.style.zoom = zoom;
        }
    }

    return (
        <button onClick={captureAllScreenshots}>Take screen-shots</button>
    )
}