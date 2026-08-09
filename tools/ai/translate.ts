import {Interface} from "readline/promises";
import {processFiles} from "../utils/process-files";
import {existsSync, mkdirSync} from "fs";
import {dirname} from "path";
import {aiObjWithGroundingReq} from "../utils/ai-req";
import {translatePrompt} from "./prompts/translate.prompt";
import { z } from "zod";

export const aiTranslate = async (rl: Interface, origLang: string, dir: string, fileNames: string[]) => {
    const destLang = process.argv[4];

    if (!origLang || !destLang) {
        throw new Error('Usage: translate <origLang> <destLang>.');
    }

    await processFiles(dir, fileNames, async (file: string, save, fileName) => {
        const newFilePath = `${dir.replace(origLang, destLang)}${fileName}`;

        console.log('New file is:', newFilePath);

        try {
            mkdirSync(dirname(newFilePath), {recursive: true});
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (e) {
            // ignore
        }

        if (existsSync(newFilePath)) {
            console.log('Dest file already exists. Skipping.');
            return;
        }

        const res = await aiObjWithGroundingReq(translatePrompt(origLang, destLang, file), z.object({
            newFileContents: z.string().describe('New file contents after your work.'),
            summary: z.string().describe('Summary of your work and all the changes. Inform the user what was changed and why.'),
        }));

        save(res.obj.newFileContents, undefined, newFilePath);

        console.log('Summary:', res.obj.summary);
        console.log('Grounding:', JSON.stringify(res.grounding, null, 2));
    });
};