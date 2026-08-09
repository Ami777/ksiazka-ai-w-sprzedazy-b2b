import {Interface} from "readline/promises";
import {shouldContinueIfUncommittedChanges} from "../utils/has-uncommited-changes";
import {processFiles} from "../utils/process-files";
import {aiObjReq} from "../utils/ai-req";
import {z} from "zod";
import {editPrompt} from "./prompts/edit.prompt";
import {conf} from "../../src/utils/conf";

export const aiEdit = async (rl: Interface, lang: string, dir: string, fileNames: string[]) => {
    await shouldContinueIfUncommittedChanges(rl, dir);

    await processFiles(dir, fileNames, async (file: string, save) => {
        const res = await aiObjReq(editPrompt(lang, file, conf().additionalGuidelinesForEditor), z.object({
            newFileContents: z.string().describe('New file contents after your work.'),
            summary: z.string().describe('Summary of your work and all the changes. Inform the user what was changed and why.'),
        }));

        save(res.newFileContents);

        console.log('Summary:', res.summary);
    });
};