import "dotenv/config";
import TelegramBot from "node-telegram-bot-api";

if (!process.env.BOT_TOKEN) {
    throw new Error("BOT_TOKEN is missing");
}

export const bot = new TelegramBot(
    process.env.BOT_TOKEN,
    {
        polling: true
    }
);