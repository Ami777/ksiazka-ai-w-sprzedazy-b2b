import {readdirSync, readFileSync} from "fs";
import {processFiles} from "./utils/process-files";
import {aiObjReq} from "./utils/ai-req";
import {z} from "zod";
import {basename, dirname} from "path";
import {updateChapterUsingTranscriptPrompt} from "./dictate/prompts/update-chapter-using-transcript.prompt";
import {recordNodeAudio} from "./dictate/rec";

const COMPONENTS_DIR = './src/book-elements/';

const exampleFileName = './src/content/pl-PL/4-Before-start.tsx';
const [, , chapterFileName, mode] = process.argv; // chapterFileName = './src/content/pl/11-Debugging.content.tsx';

if (!chapterFileName || !mode || !['txt', 'audio'].includes(mode) || !chapterFileName.startsWith('./src/content/')) {
    throw new Error('Usage: dictate <chapterFileNameStartingWith./src/content> <mode(txt|audio)>');
}

const bookElementsFileNames = (
    readdirSync(COMPONENTS_DIR, {
        recursive: true,
    }) as string[])
    .filter(f => f.endsWith('.tsx'))
    .map(f => `@/book-elements/${f}`);

const loadPartOfComponent = (fn: string): string => {
    const contents = readFileSync(fn, 'utf-8');

    if (contents.includes('@AI-COMPONENTS-CUT-HERE')) {
        return contents.substring(0, contents.indexOf('@AI-COMPONENTS-CUT-HERE') + 100).replace('@AI-COMPONENTS-CUT-HERE', '') + '\n...';
    }

    if (contents.includes('=> (')) {
        return contents.substring(0, contents.indexOf('=> (') + 100) + '\n...';
    }

    if (contents.includes('=> {')) {
        return contents.substring(0, contents.indexOf('=> {') + 100) + '\n...';
    }

    return contents;
}

const availableComponents: {
    importFileName: string;
    contents: string;
}[] = bookElementsFileNames.map(fn => ({
    importFileName: fn,
    contents: loadPartOfComponent(fn.replace('@/book-elements/', COMPONENTS_DIR)),
}));

// console.log(availableComponents);

const exampleFile = readFileSync(exampleFileName, 'utf-8');

const processInstructions = async (transcript: string) => {
    await processFiles(dirname(chapterFileName) + '/', [basename(chapterFileName)], async (file: string, save) => {
        const res = await aiObjReq(updateChapterUsingTranscriptPrompt(
            transcript,
            file,
            exampleFile,
            availableComponents
        ), z.object({
            conceptNote: z.string().describe('Short concept plan. What you have understood fron the transcript and how are you going to implement it.'),
            frameworkPlan: z.string().describe('Plan for the changes. The structure of new or modified information, including headers, text elements and other components you plan to use in order to implement what user said.'),
            newFileContents: z.string().describe('New file contents after your work.'),
            summary: z.string().describe('Summary of your work and all the changes. Inform the user what was changed and why.'),
        }));


        console.log('\n\nConcept note:', res.conceptNote);
        console.log('\n\nFramework plan:', res.frameworkPlan);
        save(res.newFileContents);
        console.log('\n\nSummary:', res.summary);
    });
};

function getTextInput(): string {
    console.log('>>>>> READING INSTRUCTIONS FROM ./instructions.txt');
    return readFileSync('./instructions.txt', 'utf-8');
}

(async () => {

    switch (mode) {
        case 'txt': {
            await processInstructions(getTextInput());
            break;
        }
        case 'audio': {
            recordNodeAudio(processInstructions);
        }
    }

})();
