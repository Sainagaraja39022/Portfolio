type AnswerPart =
  | { kind: "text" | "bold"; text: string }
  | { kind: "link"; text: string; href: string };

const allowedHosts = new Set(["sainagaraja.onrender.com", "github.com", "doi.org", "www.linkedin.com"]);
const answerToken = /\[([^[\]\n]+)\]\((https:\/\/[^\s<>[\]()]+)\)|\*\*[^*\n]+\*\*|https:\/\/[^\s<>[\]()]+/g;

export function parseAssistantAnswer(text: string): AnswerPart[] {
  const parts: AnswerPart[] = [];
  let end = 0;

  for (const match of text.matchAll(answerToken)) {
    parts.push({ kind: "text", text: text.slice(end, match.index) });
    const token = match[0];
    if (token.startsWith("**")) {
      parts.push({ kind: "bold", text: token.slice(2, -2) });
    } else {
      const rawUrl = match[2] ?? token;
      const url = match[2] ? rawUrl : rawUrl.replace(/[.,!?;:]+$/, "");
      try {
        const parsed = new URL(url);
        if (!parsed.username && !parsed.password && allowedHosts.has(parsed.hostname)) {
          parts.push({ kind: "link", text: match[1] ?? url, href: url });
          if (!match[2]) parts.push({ kind: "text", text: rawUrl.slice(url.length) });
        } else {
          parts.push({ kind: "text", text: token });
        }
      } catch (error) {
        if (!(error instanceof TypeError)) throw error;
        parts.push({ kind: "text", text: token });
      }
    }
    end = match.index + token.length;
  }
  parts.push({ kind: "text", text: text.slice(end) });
  return parts;
}
