import { telegramApiClient } from "../adapters/telegramApiClient.ts";
import { unrecognizedMessagePresenter } from "../presentation/unrecognizedMessagePresenter.ts";

export const unrecognizedMessageUseCase = {
    async execute({ chatId }: { chatId: number }) {
        await telegramApiClient.sendMessage(chatId, unrecognizedMessagePresenter.commandHelp());
    },
};
