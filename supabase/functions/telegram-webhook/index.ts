// Setup type definitions for built-in Supabase Runtime APIs
import "jsr:@supabase/functions-js@^2/edge-runtime.d.ts";
import { withSupabase } from "jsr:@supabase/server@^1";
import { WEBHOOK_SECRET } from "../../src/botConfig.ts";

import { routeMessage, type TelegramUpdate } from "../../src/presentation/telegramWebhookRoutes.ts";

export default {
    fetch: withSupabase({
        auth: "none",
    }, async (req: Request) => {
        if (req.method !== "POST") {
            return Response.json({ message: "Method Not Allowed" }, { status: 405 });
        }
        if (req.headers.get("X-Telegram-Bot-Api-Secret-Token") !== WEBHOOK_SECRET) {
            return Response.json({ message: "Unauthorized" }, { status: 401 });
        }

        const update: TelegramUpdate | null = await req.json().catch(() => null);

        // Edited messages, channel posts etc. are ignored without a reply
        if (update?.message) {
            try {
                await routeMessage(update.message);
            } catch {
                console.error("Failed to handle update");
            }
        }

        // Always 200, otherwise Telegram redelivers the same update
        return Response.json({});
    }),
};
