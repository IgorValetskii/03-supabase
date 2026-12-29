import { frankfurterApiClient } from "../adapters/frankfurterApiClient.ts";
import { telegramApiClient } from "../adapters/telegramApiClient.ts";
import { convertCurrencyPresenter } from "../presentation/convertCurrencyPresenter.ts";

export const convertCurrencyUseCase = {
    async execute({ chatId, amount, from, to }: {
        chatId: number;
        amount: number | null;
        from: string | null;
        to: string | null;
    }) {
        if (amount === null || !Number.isFinite(amount) || amount <= 0 || !from || !to) {
            return telegramApiClient.sendMessage(chatId, convertCurrencyPresenter.invalidRequest());
        }

        let quote;
        try {
            quote = from === to
                ? { rate: 1, date: new Date().toISOString().slice(0, 10) }
                : await frankfurterApiClient.getRate(from, to);
        } catch {
            return telegramApiClient.sendMessage(chatId, convertCurrencyPresenter.serviceUnavailable());
        }

        if ("unknownCurrency" in quote) {
            return telegramApiClient.sendMessage(
                chatId,
                convertCurrencyPresenter.unknownCurrency(quote.unknownCurrency),
            );
        }
        const { rate, date } = quote;
        const converted = amount * rate;
        if (!Number.isFinite(converted)) {
            return telegramApiClient.sendMessage(chatId, convertCurrencyPresenter.invalidRequest());
        }
        const text = convertCurrencyPresenter.conversion({ amount, from, to, converted, rate, date });
        await telegramApiClient.sendMessage(chatId, text);
    },
};
