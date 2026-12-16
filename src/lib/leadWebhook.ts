/** Rota antiga, sem uso: o envio ao CRM é feito no servidor (src/lib/crm.server.ts). */
export async function sendLeadWebhook(_lead: Record<string, unknown>): Promise<void> {}
export async function testLeadWebhook(_url: string): Promise<void> {
  throw new Error("Envio pelo navegador desativado. O CRM recebe os leads pelo servidor.");
}
