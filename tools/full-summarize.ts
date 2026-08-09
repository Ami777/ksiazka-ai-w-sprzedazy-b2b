import {readdirSync, statSync, writeFileSync} from "node:fs";
import {CONFIG} from "../src/config/config";
import {readFileSync} from "fs";
import {aiObjReq} from "./utils/ai-req";
import {fullSummarizePrompt} from "./full-summarize/prompts/full-summarize.prompt";
import {z} from "zod";
import { join } from "node:path";

run()
    .then(() => {
        console.log('Done.');
    })
    .catch(err => {
        console.error(err);
    });

async function run() {
    console.log(`Running AI in full summarize mode.`);

    const lang = process.argv[2] || CONFIG.lang;

    const dir = `./src/content/${lang}/`;

    console.log(`Scanning directory ${dir}...`);

    const fileNames = (readdirSync(dir, {
        recursive: true,
    }) as string[])
        .filter(f => {
            const stats = statSync(dir + f);
            return stats.isFile() && f.endsWith('.summary.json');
        })
        .sort((a: string, b: string) => a.localeCompare(b));

    console.log('Found', fileNames.length, 'files.');
    console.log('Example files:\n', fileNames.slice(0, 10).map((f, i) => `${i}: ${f}`).join('\n'));

    const chapterSummaries = fileNames.map(fn => ({
        fileName: fn,
        partialSummary: JSON.parse(readFileSync(`${dir}${fn}`, 'utf-8')).data,
    }));

    console.log('Generating full summary of the book...');

    const res = await aiObjReq(fullSummarizePrompt(lang, chapterSummaries), z
        .object({
            bookOverallTopic: z
                .string()
                .min(1)
                .describe("A concise sentence defining the main subject of the book."),
            bookValueProposition: z
                .string()
                .min(1)
                .describe(
                    "1-2 sentences explaining the core benefit for the reader (why read this book).",
                ),
            bookContentOverview: z
                .string()
                .min(1)
                .describe(
                    "A paragraph summarizing the book's structure or reader journey.",
                ),
            bookKeyTakeaways: z
                .array(z.string().min(1))
                .min(5) // Ensure at least 5 key takeaways
                .max(7) // Allow up to 7 key takeaways
                .describe(
                    "List of 5-7 crucial insights or skills gained from the entire book.",
                ),
            engagingDescription: z
                .string()
                .min(50) // Ensure a reasonably descriptive length
                .describe(
                    "A 3-5 sentence engaging description to capture reader interest.",
                ),
            promotionalTexts: z
                .array(
                    z
                        .string()
                        .min(10) // Min length for a meaningful snippet
                        .max(280), // Max length (e.g., Twitter limit)
                )
                .min(5) // Ensure at least 5 promotional texts
                .max(10) // Allow up to 10 promotional texts
                .describe(
                    "List of 5-10 short, catchy promotional snippets with varied tones (neutral, enthusiastic, urgency/FOMO).",
                ),
        })
        .describe(
            "Schema for the synthesized book summary, description, and promotional texts generated from chapter summaries.",
        ),
    );

    console.log('Book overall topic:', res.bookOverallTopic);

    writeFileSync(`./src/content/${CONFIG.lang}/full-summary.json`, JSON.stringify(res, null, 2));

    console.log(`Done. Output written to ./src/content/${CONFIG.lang}/full-summary.json.`);
}