import { bot } from "./bot.js";
import { isAuthorized } from "./middleware/auth.js";

import {
    shutdown,
    restart,
    lock,
    cancelShutdown
} from "./commands/power.js";

import {
    getBattery,
    getStatus
} from "./commands/system.js";

import {
    openChrome,
    openNotepad,
    openCalculator
} from "./commands/app.js";

const pending = new Map();

bot.on("message", async (msg) => {

    if (!isAuthorized(msg)) return;

    const chatId = msg.chat.id;
    const command = msg.text?.trim();

    // Ignore old messages
    if (Date.now() / 1000 - msg.date > 60) return;

    try {

        switch (command) {

            case "/start":
                await bot.sendMessage(chatId, `
💻 Laptop Controller

/status - System status
/battery - Battery percentage
/shutdown - Shutdown laptop
/restart - Restart laptop
/confirm - Confirm power action
/cancel - Cancel power action
/lock - Lock laptop
/chrome - Open Chrome
/notepad - Open Notepad
/calculator - Open Calculator
                `);
                break;

            case "/status":
                await bot.sendMessage(
                    chatId, await getStatus()
                );
                break;

            case "/battery":
                await bot.sendMessage(
                    chatId, await getBattery()
                );
                break;

            case "/shutdown":
            case "/restart":
                pending.set(chatId, {
                    command,
                    expires: Date.now() + 30000
                });

                await bot.sendMessage(
                    chatId,
                    "Send /confirm within 30 seconds to proceed."
                );
                break;

            case "/confirm": {
                const action = pending.get(chatId);
                pending.delete(chatId);

                if (!action || Date.now() > action.expires) {
                    await bot.sendMessage(
                        chatId, "No valid pending action."
                    );
                    break;
                }

                if (action.command === "/shutdown") {
                    await shutdown();
                } else {
                    await restart();
                }

                await bot.sendMessage(
                    chatId,
                    "Scheduled in 60 seconds. Send /cancel to abort."
                );
                break;
            }

            case "/cancel":
                pending.delete(chatId);

                try {
                    await cancelShutdown();
                    await bot.sendMessage(chatId, "Shutdown cancelled.");
                } catch {
                    await bot.sendMessage(chatId, "No scheduled shutdown found. Pending confirmation cleared.");
                }
                break;

            case "/lock":
                await lock();
                await bot.sendMessage(chatId, "Laptop locked.");
                break;

            case "/chrome":
                await openChrome();
                await bot.sendMessage(chatId, "Chrome opened.");
                break;

            case "/notepad":
                await openNotepad();
                await bot.sendMessage(chatId, "Notepad opened.");
                break;

            case "/calculator":
                await openCalculator();
                await bot.sendMessage(chatId, "Calculator opened.");
                break;

            default:
                await bot.sendMessage(
                    chatId, "Unknown command. Send /start."
                );
        }

    } catch (error) {

        console.error(error.message);

        await bot.sendMessage(
            chatId, "Failed to execute command."
        );
    }
});

bot.on("polling_error", (error) => {
    console.error("Telegram connection error:", error.code);
});

console.log("Laptop controller is running...");