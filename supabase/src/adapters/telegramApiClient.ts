import { config } from "../config.ts";

export const telegramApiClient = {
    baseUrl: `https://api.telegram.org/bot${config.telegramBotToken}`,

    async sendMessage(chatId: number, text: string): Promise<void> {
        const response = await fetch(
            `${this.baseUrl}/sendMessage`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ chat_id: chatId, text }),
            },
        );
        const data = await response.json();
        if (!data.ok) {
            throw new Error(data.description ?? "Telegram sendMessage failed");
        }
    },

    async setWebhook(webhookUrl: string): Promise<boolean> {
        const response = await fetch(`${this.baseUrl}/setWebhook`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url: webhookUrl, secret_token: config.webhookSecret }),
        });
        const data = await response.json();
        if (!data.ok) {
            throw new Error(data.description ?? "Telegram setWebhook failed");
        }
        return data.result;
    },
};
