import {readFileSync} from "fs";
import {writeFileSync} from "node:fs";
import {naiveHash} from "./naive-hash";

export const processFiles = async (dir: string, fileNames: string[], callback: (file: string, save: (newContents: string, postfix?: string, newFilePath?: string) => void, fileName: string,) => Promise<void>) => {
    for (const fileName of fileNames) {
        console.log(`Processing ${fileName}...`);
        const contents = readFileSync(`${dir}${fileName}`, 'utf-8');
        try {
            await callback(contents, (newContents: string, postfix = '', newFilePath = `${dir}${fileName}${postfix}`) => {
                console.log(`Saving new ${fileName}...`);
                writeFileSync(newFilePath, newContents, 'utf-8');
            }, fileName);
        } catch (e) {
            console.error('Error while processing file', fileName, e);
        }
    }
}

export const processFilesMetadata = async (dir: string, fileNames: string[], postfix: string, callback: (file: string, save: <T>(newData: T) => void) => Promise<void>) => {
    for (const fileName of fileNames) {
        const contents = readFileSync(`${dir}${fileName}`, 'utf-8');
        const hash = naiveHash(contents.trim());
        console.log(`Loading metadata ${fileName}${postfix}...`);

        try {
            const metadata = JSON.parse(readFileSync(`${dir}${fileName}${postfix}`, 'utf-8'));
            if (metadata.hash === hash) {
                console.log(`Skipping file, nothing has changed [hash: ${hash}].`);
                continue;
            }
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (e) { /* empty */
        }

        console.log(`Processing ${fileName} [hash: ${hash}]...`);
        try {
            await callback(contents, <T>(newData: T) => {
                console.log(`Saving new ${fileName}${postfix}...`);
                writeFileSync(`${dir}${fileName}${postfix}`, JSON.stringify({
                    updatedAt: new Date(),
                    hash,
                    data: newData,
                }, null, 2), 'utf-8');
            });
        } catch (e) {
            console.error('Error while processing file', fileName, e);
        }
    }
}