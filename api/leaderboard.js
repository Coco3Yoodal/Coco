import { put, head } from "@vercel/blob";

/* Squish Lab leaderboard — one JSON blob, top 100, best score per username.
   $0 on Vercel Hobby: 1 advanced Blob op (put) per accepted score update,
   head() reads are simple ops, GET responses CDN-cached 20s.
   No accounts, no passwords, no personal data: username + score only. */

const PATH = "leaderboard.json";
const RANKS = [[0,"Squish Rookie"],[50,"Squish Squeezer"],[120,"Squish Fan"],[250,"Squish Pro"],[400,"Squish Star"],[600,"Squish Champion"],[900,"Squish Hero"],[1300,"Squish Legend"],[1900,"Squish Master"],[2800,"Squish Grand Master"],[3600,"Squish Titan"],[4600,"Squish Wizard"],[5800,"Squish Royalty"],[7200,"Squish Monarch"],[9000,"Squish Mythic"],[11500,"Squish Celestial"],[15000,"Squish Cosmic"],[20000,"Squish Eternal"],[28000,"Squish Astral"],[42000,"Squish Infinite"]];
const rankName = (squishes) => { let n = RANKS[0][1]; for (const [at, name] of RANKS) if (squishes >= at) n = name; return n; };

/* Basic username filter: length, charset, no links, small profanity list.
   Not a full moderation system — admin DELETE below removes anything that slips through. */
const BLOCKED = ["fuck","shit","bitch","cunt","nigger","nigga","faggot","retard","whore","slut","pussy","porn","admin","moderator","squishlab","official"];
const BLOCKED_WORD = ["dick","sex"]; /* whole-token only: Essex / Dickson are fine */
function cleanName(raw) {
  if (typeof raw !== "string") return null;
  const name = raw.trim().replace(/\s+/g, " ");
  if (name.length < 3 || name.length > 16) return null;
  if (!/^[\p{L}\p{N} _.\-]+$/u.test(name)) return null;
  const squashed = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (/(https?|www|com|net|org|gg|io|xyz)/.test(squashed) && /\./.test(name)) return null;
  if (BLOCKED.some((w) => squashed.includes(w))) return null;
  if (name.toLowerCase().split(/[^a-z0-9]+/).some((t) => BLOCKED_WORD.includes(t))) return null;
  return name;
}

async function readBoard() {
  let meta;
  try { meta = await head(PATH); }
  catch (err) {
    /* Only a genuinely missing blob means an empty board. Any other
       read failure must throw: returning [] here would let the next
       POST overwrite the real leaderboard with a single entry. */
    if (/not.?found/i.test(String(err && (err.name + " " + err.message)))) return [];
    throw err;
  }
  const r = await fetch(meta.url + "?v=" + new Date(meta.uploadedAt).getTime(), { cache: "no-store" });
  if (!r.ok) throw new Error("leaderboard read failed: " + r.status);
  const data = await r.json();
  if (!Array.isArray(data.entries)) throw new Error("leaderboard data malformed");
  return data.entries;
}

async function writeBoard(entries) {
  await put(PATH, JSON.stringify({ updatedAt: new Date().toISOString(), entries }), {
    access: "public", addRandomSuffix: false, allowOverwrite: true,
    contentType: "application/json", cacheControlMaxAge: 0,
  });
}

const pub = (entries) => entries.slice(0, 50).map((e, i) => ({
  place: i + 1, name: e.name, score: e.score, squishes: e.squishes, rank: rankName(e.squishes),
}));

export default async function handler(req, res) {
  res.setHeader("Content-Type", "application/json");
  try {
    if (req.method === "GET") {
      const entries = await readBoard();
      res.setHeader("Cache-Control", "public, s-maxage=20, stale-while-revalidate=60");
      return res.status(200).json({ entries: pub(entries), total: entries.length });
    }

    if (req.method === "DELETE") {
      const key = process.env.LEADERBOARD_ADMIN_KEY;
      if (!key || req.headers["x-admin-key"] !== key) return res.status(403).json({ error: "Forbidden" });
      const name = cleanName(req.body?.name || "");
      if (!name) return res.status(400).json({ error: "Bad name" });
      const entries = (await readBoard()).filter((e) => e.name.toLowerCase() !== name.toLowerCase());
      await writeBoard(entries);
      return res.status(200).json({ ok: true, total: entries.length });
    }

    if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

    const { name: rawName, score, squishes, website } = req.body || {};
    if (website) return res.status(200).json({ ok: true }); /* honeypot: bots fill it, humans never see it */
    const name = cleanName(rawName);
    if (!name) return res.status(400).json({ error: "Username must be 3-16 letters, numbers, spaces, _ . or - and family-friendly." });
    if (!Number.isInteger(score) || !Number.isInteger(squishes)) return res.status(400).json({ error: "Bad score." });
    /* Sanity caps from game math: max combo x5, golden x10 rare.
       Average points per squish above 12 is not reachable in real play. */
    if (squishes < 1 || squishes > 200000 || score < 1 || score > 2400000 || score > squishes * 12 + 100)
      return res.status(400).json({ error: "That score doesn't look like real play." });

    const entries = await readBoard();
    const key = name.toLowerCase();
    const existing = entries.find((e) => e.name.toLowerCase() === key);
    const now = Date.now();
    if (existing) {
      if (score <= existing.score) {
        const place = entries.findIndex((e) => e.name.toLowerCase() === key) + 1;
        return res.status(200).json({ ok: true, place, improved: false, total: entries.length, entries: pub(entries) });
      }
      if (now - new Date(existing.at).getTime() < 60000)
        return res.status(429).json({ error: "Slow down — one score update per minute." });
      existing.name = name; existing.score = score; existing.squishes = squishes; existing.at = new Date(now).toISOString();
    } else {
      entries.push({ name, score, squishes, at: new Date(now).toISOString() });
    }
    entries.sort((a, b) => b.score - a.score || b.squishes - a.squishes);
    const trimmed = entries.slice(0, 100);
    await writeBoard(trimmed);
    const place = trimmed.findIndex((e) => e.name.toLowerCase() === key) + 1;
    return res.status(200).json({ ok: true, place: place || null, improved: place > 0, total: trimmed.length, entries: pub(trimmed) });
  } catch (err) {
    return res.status(500).json({ error: "Leaderboard is taking a breather — try again in a minute." });
  }
}
