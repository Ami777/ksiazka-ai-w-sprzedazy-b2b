import {aiProofread} from "./ai/proofread";
import {readdirSync, statSync} from "node:fs";
import * as readline from "node:readline/promises";
import {Interface} from "node:readline/promises";
import {CONFIG} from "../src/config/config";
import {aiFactCheck} from "./ai/fact-check";
import {aiEdit} from "./ai/edit";
import {aiSummarize} from "./ai/summarize";
import {aiTranslate} from "./ai/translate";

// https://chatgpt.com/c/67e1838c-57f0-800f-8bbe-8f29fb454e2f

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

run(process.argv[2], rl)
    .then(() => {
        console.log('Done.');
    })
    .catch(err => {
        console.error(err);
    })
    .finally(() => {
        rl.close();
    });

async function run(mode: string, rl: Interface) {
    console.log(`Running AI in ${mode} mode.`);

    const lang = process.argv[3] || CONFIG.lang;

    if (!lang) {
        throw new Error('Language is required as the third argument or in CONFIG.lang.');
    }

    const dir = `./src/content/${lang}/`;

    console.log(`Scanning directory ${dir}...`);

    const fileNames = (readdirSync(dir, {
        recursive: true,
    }) as string[])
        .filter(f => {
            const stats = statSync(dir + f);
            return stats.isFile() && f.endsWith('.tsx');
        })
        .sort((a: string, b: string) => a.localeCompare(b));

    console.log('Found', fileNames.length, 'files.');
    console.log('Example files:\n', fileNames.slice(0, 10).map((f, i) => `${i}: ${f}`).join('\n'));

    const fileToContinue = await rl.question('File to continue from (number, file name or "all") [all]: ') || 'all';

    const chosenFileNames = fileToContinue === 'all'
        ? fileNames
        : (
            Number(fileToContinue) == fileToContinue as unknown as (string | number)
                ? [fileNames[fileToContinue]]
                : [fileToContinue]
        );

    console.log(`Continuing with ${chosenFileNames.length} files.`, chosenFileNames.length === 1 ? `File: ${chosenFileNames[0]}` : '');

    switch (mode) {
        case 'fact-check':
            return aiFactCheck(
                rl,
                lang,
                dir,
                chosenFileNames,
            );
        case 'edit':
            return aiEdit(
                rl,
                lang,
                dir,
                chosenFileNames,
            );
        case 'proofread':
            return aiProofread(
                rl,
                lang,
                dir,
                chosenFileNames,
            );
        case 'summarize':
            return aiSummarize(
                rl,
                lang,
                dir,
                chosenFileNames,
            );
        case 'translate':
            return aiTranslate(
                rl,
                lang,
                dir,
                chosenFileNames,
            );
        default:
            throw new Error('Unknown mode.');
    }
}