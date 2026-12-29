import { convertCurrencyUseCase } from "../application/convertCurrencyUseCase.ts";
import { startGreetingUseCase } from "../application/startGreetingUseCase.ts";
import { getWeatherUseCase } from "../application/getWeatherUseCase.ts";
import { unrecognizedMessageUseCase } from "../application/unrecognizedMessageUseCase.ts";

interface TelegramMessage {
    chat?: { id?: number };
    text?: string;
    from?: { first_name?: string };
}

export interface TelegramUpdate {
    message?: TelegramMessage;
}

export function parseAmount(value?: string): number | null {
    if (!value) return null;
    if (!/^-?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(value)) return null;
    const amount = Number(value.replace(",", "."));
    return Number.isFinite(amount) ? amount : null;
}

export function parseCurrency(value?: string): string | null {
    if (!value) return null;
    return /^[a-z]{3}$/i.test(value) ? value.toUpperCase() : null;
}

export function routeMessage(message: TelegramMessage): Promise<void> {
    const chatId = message.chat?.id;
    if (typeof chatId !== "number" || !Number.isSafeInteger(chatId)) return Promise.resolve();

    const text = typeof message.text === "string" ? message.text.trim() : "";
    const [word, ...args] = text.split(/\s+/);
    const command = word.replace(/@[a-z0-9_]+$/i, "").toLowerCase();

    switch (command) {
        case "/start": {
            const name = message.from?.first_name;
            return startGreetingUseCase.execute({
                chatId,
                firstName: typeof name === "string" ? name.trim() || null : null,
            });
        }
        case "/weather":
            return getWeatherUseCase.execute({ chatId, city: args.join(" ") || null });
        case "/convert":
            return convertCurrencyUseCase.execute({
                chatId,
                amount: parseAmount(args[0]),
                from: parseCurrency(args[1]),
                to: args.length === 3 ? parseCurrency(args[2]) : null,
            });
        default:
            return unrecognizedMessageUseCase.execute({ chatId });
    }
}
