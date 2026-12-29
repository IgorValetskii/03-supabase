function required(name: string): string {
    const value = Deno.env.get(name)?.trim();
    if (!value) throw new Error(`Missing required environment variable: ${name}`);
    return value;
}

export const TELEGRAM_TOKEN = Deno.env.get("TELEGRAM_BOT_TOKEN")?.trim() || required("TELEGRAM_TOKEN");
export const WEBHOOK_SECRET = required("WEBHOOK_SECRET");
export function getWeatherApiKey(): string {
    return required("WEATHER_API_KEY");
}

if (!/^[A-Za-z0-9_-]{1,256}$/.test(WEBHOOK_SECRET)) {
    throw new Error("Invalid WEBHOOK_SECRET format");
}
