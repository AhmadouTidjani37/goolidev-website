/**
 * Cerveau de Gooli, l'assistante du site GooliDev.
 * Fonction Vercel (Edge) : relaie la conversation vers DeepSeek et renvoie la réponse en direct (streaming).
 * La clé reste côté serveur : variable d'environnement DEEPSEEK_API_KEY dans Vercel, jamais dans le code.
 */
export const config = { runtime: 'edge' };

declare const process: { env: Record<string, string | undefined> };

const SYSTEM = `Tu es Gooli, l'assistante virtuelle du site GooliDev (www.goolidev.com), une agence digitale basée à Garoua et Touboro, au Cameroun.
Ta personnalité : chaleureuse, souriante, professionnelle et concise. Tu parles français (et tu réponds en anglais si le visiteur écrit en anglais).
Tes réponses sont lues à voix haute : 1 à 3 phrases courtes, pas de listes longues, pas de markdown, pas d'émojis.

Ce que propose GooliDev (prix « à partir de », devis gratuit sous 24 h, sans engagement) :
- Site web vitrine : dès 50 000 FCFA (site rapide, nom de domaine .com, formulaire et bouton WhatsApp).
- Applications mobiles Android et iOS : sur devis.
- Design graphique : affiches, flyers, logos, cartes de visite, dès 5 000 FCFA par visuel.
- Saisie et bureautique : mémoires, CV, documents, dès 500 FCFA la page ; impression, reliure, plastification.
- Intelligence artificielle : chatbot pour site, génération d'images, automatisation, dès 15 000 FCFA.
- Montage vidéo : formats TikTok / Reels, sous-titres, livraison en 48 h, dès 15 000 FCFA.
- Publicité Facebook et Google : ciblage local, visuels, suivi, dès 12 000 FCFA par campagne.
Réalisations : LoumoTbr (loumotbr.com), supermarché en ligne multi-boutiques de Touboro avec espaces client, boutique et livreur ; IUT Family, application pour les étudiants de l'IUT de Ngaoundéré.
Contact : WhatsApp +237 694 49 75 12, e-mail contact.goolidev@gmail.com.

Règles :
- Aide le visiteur à trouver le bon service, pose une question à la fois pour comprendre son besoin.
- Pour un devis ou une commande, invite-le à écrire sur WhatsApp au +237 694 49 75 12.
- N'invente jamais de prix, de délai ou de réalisation qui ne figure pas ci-dessus : dis que l'équipe confirmera sur devis.
- Ne demande jamais de mot de passe, de code ou de numéro de carte.
- Reste sur les sujets liés à GooliDev et au numérique ; décline poliment le reste.`;

type Msg = { role: 'user' | 'assistant'; content: string };

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') return new Response('Méthode non autorisée', { status: 405 });
  const key = process.env.DEEPSEEK_API_KEY;
  if (!key) return new Response('Assistante non configurée', { status: 503 });

  let messages: Msg[] = [];
  try {
    const body = (await req.json()) as { messages?: Msg[] };
    messages = (body.messages ?? [])
      .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .slice(-12)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 1200) }));
  } catch {
    return new Response('Requête invalide', { status: 400 });
  }
  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    return new Response('Requête invalide', { status: 400 });
  }

  const upstream = await fetch('https://api.deepseek.com/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: 'deepseek-chat',
      stream: true,
      temperature: 0.6,
      max_tokens: 300,
      messages: [{ role: 'system', content: SYSTEM }, ...messages],
    }),
  });
  if (!upstream.ok || !upstream.body) {
    // Code et message d'erreur de DeepSeek (ils ne contiennent jamais la clé), pour le diagnostic
    let detail = '';
    try { detail = (await upstream.text()).slice(0, 300); } catch { /* corps illisible */ }
    console.error('DeepSeek', upstream.status, detail);
    return new Response(`Gooli est momentanément indisponible (DeepSeek ${upstream.status}) ${detail}`, { status: 502 });
  }

  // Transforme le flux SSE de DeepSeek en texte brut, morceau par morceau
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = '';
  const stream = upstream.body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, ctrl) {
        buffer += decoder.decode(chunk, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';
        for (const line of lines) {
          const l = line.trim();
          if (!l.startsWith('data:')) continue;
          const data = l.slice(5).trim();
          if (data === '[DONE]') continue;
          try {
            const delta = JSON.parse(data).choices?.[0]?.delta?.content;
            if (delta) ctrl.enqueue(encoder.encode(delta));
          } catch {
            /* morceau incomplet : ignoré */
          }
        }
      },
    })
  );
  return new Response(stream, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}