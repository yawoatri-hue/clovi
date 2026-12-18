import "server-only"

// Envoi d'e-mails : Resend si la clé est réglée, sinon la boîte de test locale (Mailpit) pendant le développement.
type Email = { a: string; sujet: string; html: string; texte: string }

const EXPEDITEUR = process.env.EMAIL_EXPEDITEUR ?? "Clovi <bonjour@clovi.online>"

export async function envoyerEmail(e: Email): Promise<boolean> {
  try {
    if (process.env.RESEND_API_KEY) {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: EXPEDITEUR, to: [e.a], subject: e.sujet, html: e.html, text: e.texte }),
      })
      return r.ok
    }
    const boite = process.env.MAILPIT_URL ?? "http://127.0.0.1:54324"
    const [, nom, adresse] = EXPEDITEUR.match(/^(.*)<(.+)>$/) ?? [null, "Clovi", EXPEDITEUR]
    const r = await fetch(`${boite}/api/v1/send`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ From: { Email: adresse.trim(), Name: nom.trim() }, To: [{ Email: e.a }], Subject: e.sujet, HTML: e.html, Text: e.texte }),
    })
    return r.ok
  } catch {
    return false
  }
}

const echapper = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

/** E-mail d'invitation d'un membre (valable 7 jours). */
export function emailInvitation({ ecole, invitePar, lien }: { ecole: string; invitePar: string; lien: string }): Omit<Email, "a"> {
  const sujet = `${invitePar} vous invite à rejoindre ${ecole}`
  const texte = `Bonjour,\n\n${invitePar} vous invite à rejoindre l'espace de ${ecole} sur Clovi.\n\nAcceptez l'invitation ici : ${lien}\n\nCe lien est valable 7 jours.`
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#0F172A;max-width:520px">
<p>Bonjour,</p>
<p>${echapper(invitePar)} vous invite à rejoindre l'espace de <b>${echapper(ecole)}</b> sur Clovi.</p>
<p><a href="${echapper(lien)}" style="display:inline-block;background:#4F46E5;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none">Rejoindre l'école</a></p>
<p style="color:#64748B;font-size:13px">Ce lien est valable 7 jours. Si vous n'attendiez pas cette invitation, ignorez cet e-mail.</p>
</div>`
  return { sujet, texte, html }
}
