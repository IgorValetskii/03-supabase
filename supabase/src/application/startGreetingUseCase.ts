import { telegramApiClient } from "../adapters/telegramApiClient.ts";
import { startGreetingPresenter } from "../presentation/startGreetingPresenter.ts";

export const startGreetingUseCase = {
    async execute({ chatId, firstName }: { chatId: number; firstName: string | null }) {
        await telegramApiClient.sendMessage(chatId, startGreetingPresenter.greeting(firstName));
    },
};
