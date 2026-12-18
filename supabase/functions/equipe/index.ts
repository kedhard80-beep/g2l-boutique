// Fonction serveur « equipe » : ajoute, retire un membre de l'équipe ou change son mot de passe.
// Seule une personne « admin » peut l'appeler. La clé secrète reste sur le serveur Supabase.
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const rep = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return rep({ erreur: "Méthode non permise" }, 405);

  const url = Deno.env.get("SUPABASE_URL")!;
  const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });

  // Qui appelle ?
  const jeton = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  const { data: u, error: eu } = await admin.auth.getUser(jeton);
  if (eu || !u?.user) return rep({ erreur: "Connexion requise" }, 401);
  const { data: moi } = await admin.from("equipe").select("role").eq("user_id", u.user.id).maybeSingle();
  if (moi?.role !== "admin") return rep({ erreur: "Réservé à la responsable" }, 403);

  let b: Record<string, string> = {};
  try { b = await req.json(); } catch { return rep({ erreur: "Demande illisible" }, 400); }
  const action = String(b.action || "");

  if (action === "ajouter") {
    const email = String(b.email || "").trim().toLowerCase();
    const mdp = String(b.mot_de_passe || "");
    const nom = String(b.nom || "").trim().slice(0, 80);
    const role = b.role === "admin" ? "admin" : "assistant";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return rep({ erreur: "E-mail invalide" }, 400);
    if (mdp.length < 8) return rep({ erreur: "Mot de passe : 8 caractères minimum" }, 400);
    const { data: c, error } = await admin.auth.admin.createUser({ email, password: mdp, email_confirm: true });
    if (error || !c.user) return rep({ erreur: error?.message || "Création impossible" }, 400);
    const { error: e2 } = await admin.from("equipe").insert({ user_id: c.user.id, email, nom, role });
    if (e2) { await admin.auth.admin.deleteUser(c.user.id); return rep({ erreur: e2.message }, 400); }
    return rep({ ok: true });
  }

  if (action === "retirer" || action === "mot_de_passe") {
    const id = String(b.user_id || "");
    const { data: cible } = await admin.from("equipe").select("user_id").eq("user_id", id).maybeSingle();
    if (!cible) return rep({ erreur: "Membre introuvable" }, 404);
    if (action === "retirer") {
      if (id === u.user.id) return rep({ erreur: "Vous ne pouvez pas retirer votre propre compte" }, 400);
      const { error } = await admin.auth.admin.deleteUser(id);
      return error ? rep({ erreur: error.message }, 400) : rep({ ok: true });
    }
    const mdp = String(b.mot_de_passe || "");
    if (mdp.length < 8) return rep({ erreur: "Mot de passe : 8 caractères minimum" }, 400);
    const { error } = await admin.auth.admin.updateUserById(id, { password: mdp });
    return error ? rep({ erreur: error.message }, 400) : rep({ ok: true });
  }

  return rep({ erreur: "Action inconnue" }, 400);
});
