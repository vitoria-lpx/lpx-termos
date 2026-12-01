// Avisa o CRM (app.lpxmarketing.com.br) que entrou uma assinatura nova, para ele marcar o
// contrato da influenciadora como assinado. O CRM lê os termos direto deste banco: aqui só
// vai o "pode sincronizar", nenhum dado da influenciadora.
//
// Nunca derruba a assinatura: sem a env, com timeout ou com erro, só registra no log. O CRM
// é idempotente, então a próxima assinatura (ou uma rodada manual de admin) recupera o que
// ficou para trás.
//
// Env (só em Production na Vercel): CRM_SYNC_SECRET, igual ao secret TERMOS_SYNC_SECRET
// da Edge Function sync-termos-contratos no Supabase do CRM.
const CRM_SYNC_URL = "https://qvloisivtpxwwbwdktwn.supabase.co/functions/v1/sync-termos-contratos";

export async function notifyCrm(): Promise<void> {
  const secret = process.env.CRM_SYNC_SECRET;
  if (!secret) {
    console.warn("[CRM] CRM_SYNC_SECRET ausente: contrato não sincronizado agora");
    return;
  }
  try {
    const res = await fetch(CRM_SYNC_URL, {
      method: "POST",
      headers: { "x-termos-secret": secret, "Content-Type": "application/json" },
      body: "{}",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("[CRM] sincronização respondeu", res.status, (await res.text()).slice(0, 300));
    else console.log("[CRM] contrato sincronizado");
  } catch (err) {
    console.error("[CRM] falha ao avisar o CRM:", err);
  }
}
