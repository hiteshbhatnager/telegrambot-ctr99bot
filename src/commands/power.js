import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);

export const shutdown = () => {
    return run("shutdown.exe", ["/s", "/t", "60"]);
};

export const restart = () => {
    return run("shutdown.exe", ["/r", "/t", "60"]);
};

export const cancelShutdown = () => {
    return run("shutdown.exe", ["/a"]);
};

export const lock = () => {
    return run("rundll32.exe", [
        "user32.dll,LockWorkStation"
    ]);
};