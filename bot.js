import TelegramBot from "node-telegram-bot-api";

const bot = new TelegramBot("8455862020:AAEBy3jEqpMMKh4h9g4KbmowEizjhcl_IPE", { polling: true });

bot.onText(/\/key/, (msg) => {
    const key = "key_" + Math.random().toString(36).slice(2, 8);
    bot.sendMessage(msg.chat.id, "Key:\n" + key);
});