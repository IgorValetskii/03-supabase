function required(name: string): string {
    const value = Deno.env.get(name)?.trim();
    if (!value) throw new Error(`Missing required environment variable: ${name}`);
    return value;
}

const webhookSecret = required("WEBHOOK_SECRET");
if (!/^[A-Za-z0-9_-]{1,256}$/.test(webhookSecret)) {
    throw new Error("Invalid WEBHOOK_SECRET format");
}

export const config = {
    telegramBotToken: Deno.env.get("TELEGRAM_BOT_TOKEN")?.trim() || required("TELEGRAM_TOKEN"),
    webhookSecret,

    get weatherApiKey(): string {
        return required("WEATHER_API_KEY");
    },

    get publicUrl(): string {
        return Deno.env.get("PUBLIC_URL")?.trim() || required("SUPABASE_URL");
    },
} as const;
