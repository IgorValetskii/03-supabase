import type { CurrentWeather } from "../adapters/weatherApiClient.ts";

const hint = "Формат: /weather <город>\nНапример: /weather Минск";

export const getWeatherPresenter = {
    missingCity(): string {
        return `🤔 Не указан город.\n${hint}`;
    },

    serviceUnavailable(): string {
        return "⚠️ Сервис погоды сейчас недоступен, попробуй позже.";
    },

    cityNotFound(city: string): string {
        return `❌ Не нашёл город «${city}».\n${hint}`;
    },

    currentWeather(weather: CurrentWeather): string {
        const { name, country, localTime, condition, temperature, feelsLike, wind, humidity } = weather;
        return [
            `🌤 ${name}, ${country} (${localTime})`,
            `${condition}, ${temperature}°C (ощущается как ${feelsLike}°C)`,
            `Ветер ${wind} км/ч, влажность ${humidity}%`,
        ].join("\n");
    },
};
