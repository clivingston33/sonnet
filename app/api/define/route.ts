import { authorize } from "../../server/auth";
import { isJson, str } from "../../server/sources";

/**
 * GET ?word=<word>: what an English word means, from the Free Dictionary API (Wiktionary's text).
 * Returns { phonetic?, audio?, meanings: { part, definitions: { text, example? }[], synonyms }[] };
 * no meanings when the word isn't known.
 */
export async function GET(req: Request) {
  const user = authorize(req);
  if (user instanceof Response) return user;
  const word = (new URL(req.url).searchParams.get("word") ?? "").trim().toLowerCase();
  // One word and nothing else: it becomes part of the address asked for.
  if (!/^\p{L}[\p{L}'’-]{0,39}$/u.test(word)) return Response.json({ error: "Not a word" }, { status: 400 });
  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`, {
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 404) return Response.json({ meanings: [] });
    if (!res.ok) throw new Error(String(res.status));
    const body: unknown = await res.json();
    const entries = Array.isArray(body) ? body.filter(isJson) : [];
    const list = (value: unknown) => (Array.isArray(value) ? value : []);
    return Response.json({
      phonetic: entries.map((e) => str(e.phonetic)).find(Boolean),
      // A recording of the word, where there is one. The page plays this address, so only a secure one is passed on.
      audio: entries
        .flatMap((e) => list(e.phonetics))
        .map((p) => (isJson(p) ? str(p.audio) : undefined))
        .find((url) => url?.startsWith("https://")),
      meanings: entries
        .flatMap((e) => (Array.isArray(e.meanings) ? e.meanings.filter(isJson) : []))
        .map((m) => {
          const senses = list(m.definitions).filter(isJson);
          return {
            part: str(m.partOfSpeech) ?? "",
            // The first few senses: the rest are rare ones.
            definitions: senses
              .flatMap((d) => {
                const text = str(d.definition);
                return text ? [{ text, example: str(d.example) }] : [];
              })
              .slice(0, 3),
            // Listed for the part of speech and again under single senses; said once, the first few.
            synonyms: [...new Set([m, ...senses].flatMap((x) => list(x.synonyms)).flatMap((s) => str(s) ?? []))].slice(0, 6),
          };
        })
        .filter((m) => m.definitions.length),
    });
  } catch {
    return Response.json({ error: "Lookup failed" }, { status: 502 });
  }
}
