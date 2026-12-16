import { createFileRoute } from "@tanstack/react-router";
// Rota antiga (repasse pelo navegador) desativada. O envio ao CRM é feito no servidor
// (src/lib/crm.server.ts), logo depois de o lead ser gravado no banco.
export const Route = createFileRoute("/api/public/lead-webhook")({
  server: {
    handlers: {
      POST: async () =>
        new Response(
          JSON.stringify({ ok: false, error: "Rota desativada. O envio ao CRM é feito pelo servidor após gravar o lead." }),
          {
            status: 410,
            headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
          },
        ),
    },
  },
});
