interface Conversion {
    amount: number;
    from: string;
    to: string;
    converted: number;
    rate: number;
    date: string;
}

const hint = "Формат: /convert <сумма> <из валюты> <в валюту>\nНапример: /convert 100 USD EUR";
const resultFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 });

export const convertCurrencyPresenter = {
    invalidRequest(): string {
        return `🤔 Не понял запрос.\n${hint}`;
    },

    serviceUnavailable(): string {
        return "⚠️ Сервис курсов сейчас недоступен, попробуй позже.";
    },

    unknownCurrency(unknownCurrency: string): string {
        return `❌ Не знаю такую валюту (${unknownCurrency}).\n${hint}`;
    },

    conversion({ amount, from, to, converted, rate, date }: Conversion): string {
        return [
            `💱 ${amount} ${from} = ${resultFormat.format(converted)} ${to}`,
            `Курс на ${date}: 1 ${from} = ${rate} ${to}`,
        ].join("\n");
    },
};
