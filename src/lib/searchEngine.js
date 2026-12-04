// Reclaim issue search: static, client-side, zero dependencies, no network, no API keys.
// Usage: const engine = createSearchEngine(issuesJson); engine.search("my insulin costs")

const STOP = new Set(("a an the my our your i im i'm me we you is are was be been to of for in on at by with and or " +
  "about what whats how why do does did can cant can't could would should will wont it its this that these those " +
  "so too very really just get got have has had am not no any some more most much many too " +
  "cost costs price prices pay paying afford expensive high higher problem issue issues policy policies plan " +
  "reclaim stance position think feel care worried").split(/\s+/));

// Words that carry intent but would be stripped as stopwords in isolation.
const KEEP_IF_ALONE = new Set(["cost", "costs", "price", "prices", "afford"]);

export function normalize(s) {
  return (s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, "").replace(/[^a-z0-9$%\s-]/g, " ").replace(/-/g, " ").replace(/\s+/g, " ").trim();
}

// Light stemmer: handles plurals and common suffixes so "taxes"~"tax", "renting"~"rent".
export function stem(w) {
  if (w.length <= 3) return w;
  for (const [suf, rep] of [["ies", "y"], ["sses", "ss"], ["ing", ""], ["ers", "er"], ["es", ""], ["s", ""]]) {
    if (w.endsWith(suf) && w.length - suf.length >= 3) {
      if (suf === "es" && !/(sh|ch|x|z|ss)es$/.test(w)) continue; // "prices" -> handled by "s"
      return w.slice(0, -suf.length) + rep;
    }
  }
  return w;
}

// Damerau-Levenshtein (optimal string alignment) with early exit.
export function editDistance(a, b, max = 2) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    let rowMin = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const c = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      rowMin = Math.min(rowMin, d[i][j]);
    }
    if (rowMin > max) return max + 1;
  }
  return d[a.length][b.length];
}
const allowedEdits = (w) => (w.length <= 3 ? 0 : w.length <= 7 ? 1 : 2);

export function createSearchEngine(data, opts = {}) {
  const issues = data.issues;
  const W = { title: 3, synonym: 3, intent: 2.5, chapterTitle: 1.5, keyword: 1.5, summary: 1, ...opts.weights };
  // Build field token sets and phrase lists per issue.
  const docs = issues.map((it) => {
    const phrases = []; // [normalizedPhrase (stopwords removed, same as the query), weight]
    const np = (x) => { const w = normalize(x).split(" "); const c = w.filter((t) => !STOP.has(t)); return (c.length ? c : w).join(" "); };
    phrases.push([np(it.title), W.title]);
    (it.synonyms || []).forEach((s) => phrases.push([np(s), W.synonym]));
    (it.intents || []).forEach((s) => phrases.push([np(s), W.intent]));
    const fields = [
      [it.title, W.title], [(it.synonyms || []).join(" "), W.synonym], [(it.intents || []).join(" "), W.intent],
      [(it.chapters || []).map((c) => c.title || "").join(" "), W.chapterTitle],
      [((it.reclaim && it.reclaim.keyPoints) || []).join(" "), W.keyword], [(it.reclaim && it.reclaim.summary) || "", W.summary],
    ];
    const tokens = new Map(); // stem -> best weight
    for (const [text, w] of fields) for (const t of normalize(text).split(" ")) {
      if (!t || STOP.has(t)) continue; const s = stem(t);
      tokens.set(s, Math.max(tokens.get(s) || 0, w));
    }
    return { it, phrases, tokens };
  });
  // Vocabulary for spell-correction: all words from titles/synonyms/intents/chapter titles.
  const vocab = new Set();
  docs.forEach((d) => d.phrases.forEach(([p]) => p.split(" ").forEach((w) => w.length > 2 && !STOP.has(w) && vocab.add(w))));
  issues.forEach((it) => (it.chapters || []).forEach((c) => normalize(c.title || "").split(" ").forEach((w) => w.length > 3 && vocab.add(w))));
  const vocabArr = [...vocab];

  function correct(w) {
    if (vocab.has(w) || /\d/.test(w)) return { word: w, corrected: false };
    const max = allowedEdits(w); if (!max) return { word: w, corrected: false };
    let best = null, bestD = max + 1;
    for (const v of vocabArr) {
      if (Math.abs(v.length - w.length) > max || v[0] !== w[0] && max < 2) continue;
      const dist = editDistance(w, v, max);
      if (dist < bestD) { best = v; bestD = dist; }
    }
    return best ? { word: best, corrected: true, from: w } : { word: w, corrected: false };
  }

  function search(query, { limit = 5 } = {}) {
    const q0 = normalize(query);
    if (!q0) return { query, corrected: null, results: [], suggestions: popular() };
    let words = q0.split(" ");
    const content = words.filter((w) => !STOP.has(w));
    if (!content.length) words = words.filter((w) => KEEP_IF_ALONE.has(w)); else words = content;
    const fixes = [];
    words = words.map((w) => { const c = correct(w); if (c.corrected) fixes.push(`${c.from}→${c.word}`); return c.word; });
    const q = words.join(" ");
    const qStems = words.map(stem);
    const scored = docs.map((d) => {
      let score = 0; const why = [];
      // 1) phrase hits: whole synonym/title/intent appears in the query (or query inside a phrase)
      for (const [p, w] of d.phrases) {
        if (!p) continue;
        const pIn = (" " + q + " ").includes(" " + p + " ");
        const qIn = q.length >= 4 && (" " + p + " ").includes(" " + q + " ");
        if (pIn) { score += w * 2 * Math.min(3, p.split(" ").length); why.push(p); }
        else if (qIn) { score += w; why.push(p); }
      }
      // 2) token hits on stems
      for (const s of qStems) { const w = d.tokens.get(s); if (w) score += w; }
      return { issue: d.it, score, matched: [...new Set(why)].slice(0, 3) };
    }).filter((r) => r.score > 0).sort((a, b) => b.score - a.score || a.issue.rank - b.issue.rank);
    // Drop weak tail: keep results within 25% of the top score.
    const top = scored.length ? scored[0].score : 0;
    const results = scored.filter((r) => r.score >= top * 0.25).slice(0, limit);
    return { query, normalized: q, corrected: fixes.length ? fixes : null, results, suggestions: results.length ? [] : popular() };
  }

  function popular(n = 6) { return issues.filter((i) => i.status !== "TO FILL").sort((a, b) => a.rank - b.rank).slice(0, n); }

  // Chapter lookup (visitors searching a chapter by name/number).
  function searchChapters(query) {
    const q = normalize(query); const m = q.match(/^(?:ch|chapter)?\s*(\d{1,2})$/);
    const seen = new Map();
    issues.forEach((it) => (it.chapters || []).forEach((c) => seen.set(c.ch, c)));
    const all = [...seen.values()];
    if (m) return all.filter((c) => c.ch === +m[1]);
    const qs = q.split(" ").filter((w) => !STOP.has(w)).map(stem);
    return all.filter((c) => qs.length && qs.every((s) => normalize(c.title).split(" ").map(stem).includes(s)));
  }

  return { search, searchChapters, popular, _vocabSize: vocab.size };
}
