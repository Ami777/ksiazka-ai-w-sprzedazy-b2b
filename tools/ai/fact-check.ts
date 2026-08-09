import {Interface} from "readline/promises";
import {processFilesMetadata} from "../utils/process-files";
import {aiObjWithGroundingReq} from "../utils/ai-req";
import {z} from "zod";
import {factCheckPrompt} from "./prompts/fact-check.prompt";

export const aiFactCheck = async (rl: Interface, lang: string, dir: string, fileNames: string[]) => {
    await processFilesMetadata(dir, fileNames, '.fact-check.json', async (file: string, save) => {
        const res = await aiObjWithGroundingReq(factCheckPrompt(lang, file), z.object({
            factCheckResults: z
                .array(z.object({
                    item: z
                        .string()
                        .describe(
                            'The specific piece of information, data, or factual claim being evaluated.'
                        ),
                    is_accurate: z
                        .boolean()
                        .describe(
                            'Boolean indicating whether the item was found to be accurate (true) or inaccurate (false) based on verification.'
                        ),
                    explanation: z
                        .string()
                        .describe(
                            'A detailed explanation justifying the accuracy assessment. Should include corroborating or contradicting evidence found during the search. If the item could not be verified, explain why here.'
                        ),
                    sources: z
                        .array(z.string())
                        .describe(
                            'A list of URLs or citations for the sources used to verify the item.'
                        ),
                }))
                .describe(
                    'An array containing the verification results for each fact-checked item found in the text.'
                ),
        }));

        save(res);

        console.log('Done.', res.obj.factCheckResults.length, 'facts checked.', res.grounding?.groundingChunks?.length ?? 0, 'grounding chunks used.');

        const falseStatements = res.obj.factCheckResults.filter(f => !f.is_accurate);
        if (falseStatements.length > 0) {
            console.error('!!!', falseStatements.length, 'False statements found!!!');
        }
    })
};