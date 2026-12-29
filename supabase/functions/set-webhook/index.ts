// Setup type definitions for built-in Supabase Runtime APIs
import "jsr:@supabase/functions-js@^2/edge-runtime.d.ts";
import { withSupabase } from "jsr:@supabase/server@^1";

import { telegramApiClient } from "../../src/adapters/telegramApiClient.ts";

// Registers the telegram-webhook function as the bot's webhook; idempotent, safe to call any number of times
export default {
    fetch: withSupabase({
        auth: "none",
    }, async () => {
        const baseUrl = Deno.env.get("PUBLIC_URL") || Deno.env.get("SUPABASE_URL");
        if (!baseUrl) return Response.json({ message: "Missing project URL" }, { status: 500 });
        const webhookUrl = new URL("/functions/v1/telegram-webhook", baseUrl).href;
        const result = await telegramApiClient.setWebhook(webhookUrl);
        console.log("setWebhook:", webhookUrl, result);

        return Response.json({ webhookUrl, result });
    }),
};
