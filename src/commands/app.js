import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);

export const openChrome = () => {
    return run("explorer.exe", [
        "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
    ]);
};

export const openNotepad = () => {
    return run("explorer.exe", ["notepad.exe"]);
};

export const openCalculator = () => {
    return run("explorer.exe", ["calc.exe"]);
};