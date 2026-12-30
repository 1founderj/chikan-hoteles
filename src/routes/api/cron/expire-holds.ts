import { createFileRoute } from "@tanstack/react-router";
import { isCronAuthorized } from "@/lib/cron-auth.server";

export const Route = createFileRoute("/api/cron/expire-holds")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        if (!process.env["CRON_SECRET"]) {
          return new Response("Cron secret not configured", { status: 500 });
        }
        if (!isCronAuthorized(request)) {
          return new Response("Unauthorized", { status: 401 });
        }
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin.rpc("expire_stale_holds");
        if (error) {
          console.error("Hold expiry failed", error);
          return new Response("Hold expiry failed", { status: 500 });
        }
        return Response.json({ expired: data ?? 0 });
      },
    },
  },
});
