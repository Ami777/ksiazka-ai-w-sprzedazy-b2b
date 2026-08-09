import { spawnSync } from "child_process";
import { existsSync } from "fs";
import * as path from "node:path";
import {Interface} from "node:readline/promises";

export function hasUncommittedChanges(targetPath: string): boolean {
    if (!existsSync(targetPath)) return false;

    const absolutePath = path.resolve(targetPath);
    const result = spawnSync("git", ["status", "--porcelain", absolutePath], {
        encoding: "utf-8",
        stdio: ["pipe", "pipe", "ignore"],
    });

    if (result.error) return false;

    return result.stdout.trim().length > 0;
}

export const shouldContinueIfUncommittedChanges = async (rl: Interface, targetPath: string) => {
    if (
        hasUncommittedChanges(targetPath)
        &&
        (await rl.question('There are uncommitted changes. Continue anyway? [y/N]: ')) !== 'y'
    ) {
        throw new Error('There are uncommitted changes. Please commit or stash them first.');
    }
}