"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

type ChatMessage = { role: "user" | "assistant"; text: string };
type ChatResult = { answer?: string; detail?: string };

const welcome = "Hi! I’m Sai’s AI portfolio assistant. Ask me about his professional experience, projects, technical skills, achievements or career journey. I can also help you explore his resume.";
const suggestions = [
  "Tell me about Sai in 30 seconds.",
  "What makes Sai a good fit for a Java backend role?",
  "What impact has Sai delivered at work?",
  "Walk me through his best projects.",
  "What technologies does Sai use professionally?",
  "What is Sai currently learning in AI?",
  "What awards and publications does Sai have?",
  "How can I contact Sai or view his resume?",
];

function AnswerText({ text }: { text: string }) {
  const allowedHosts = new Set(["sainagaraja.onrender.com", "github.com", "doi.org", "www.linkedin.com"]);
  return text.split(/(\*\*[^*\n]+\*\*|https:\/\/[^\s<>]+)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={`${index}-${part}`}>{part.slice(2, -2)}</strong>;
    }
    if (!part.startsWith("https://")) return part;
    const url = part.replace(/[.,!?;:)\]]+$/, "");
    try {
      const parsed = new URL(url);
      if (!parsed.username && !parsed.password && allowedHosts.has(parsed.hostname)) {
        return (
          <span key={`${index}-${url}`}>
            <a href={url} rel="noopener noreferrer" target="_blank">{url}</a>
            {part.slice(url.length)}
          </span>
        );
      }
    } catch (error) {
      if (!(error instanceof TypeError)) throw error;
      return part;
    }
    return part;
  });
}

export function AssistantChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [question, setQuestion] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const sendingRef = useRef(false);
  const sessionId = useRef("");
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = messagesRef.current;
    if (container) container.scrollTop = container.scrollHeight;
  }, [messages, sending]);

  async function ask(value: string) {
    const message = value.trim();
    if (message.length < 2 || message.length > 1000 || sendingRef.current) return;
    sendingRef.current = true;
    setSending(true);
    setQuestion("");
    setError("");
    setMessages((current) => [...current, { role: "user", text: message }]);

    if (!sessionId.current && globalThis.crypto?.randomUUID) {
      sessionId.current = globalThis.crypto.randomUUID();
    }

    try {
      const response = await fetch("/api/v1/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          history: messages.slice(-8).map((entry) => ({
            role: entry.role,
            content: entry.text.slice(0, 1000),
          })),
          ...(sessionId.current ? { session_id: sessionId.current } : {}),
        }),
      });
      let result: ChatResult = {};
      if (response.headers.get("content-type")?.includes("application/json")) {
        result = await response.json();
      }
      if (!response.ok || typeof result.answer !== "string" || !result.answer.trim()) {
        setMessages(messages);
        setQuestion((current) => current || message);
        setError(
          typeof result.detail === "string"
            ? result.detail
            : response.ok ? "The assistant returned an invalid response." : `Assistant unavailable (HTTP ${response.status}).`,
        );
        return;
      }
      const answer = result.answer;
      setMessages((current) => [...current, { role: "assistant", text: answer }]);
    } catch (requestError) {
      if (!(requestError instanceof TypeError) && !(requestError instanceof SyntaxError)) throw requestError;
      setMessages(messages);
      setQuestion((current) => current || message);
      setError("The assistant service could not be reached. Please try again.");
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void ask(question);
  }

  function clearConversation() {
    setMessages([]);
    setQuestion("");
    setError("");
    setShowMore(false);
  }

  const unusedSuggestions = suggestions.filter(
    (suggestion) => !messages.some((entry) => entry.role === "user" && entry.text === suggestion),
  );
  const visibleSuggestions = showMore ? unusedSuggestions : unusedSuggestions.slice(0, 4);

  return (
    <section className="assistant-card" aria-labelledby="assistant-title">
      <div className="assistant-heading">
        <div>
          <p className="eyebrow">Career insights</p>
          <h2 id="assistant-title">Meet My AI Assistant</h2>
        </div>
        <span className="assistant-icon" aria-hidden="true">✳</span>
      </div>
      <div className="assistant-actions">
        <a href="/Sai_Naga_Raja_SDE.pdf" rel="noopener noreferrer" target="_blank">View Resume ↗</a>
        <button disabled={sending || messages.length === 0} onClick={clearConversation} type="button">
          Clear conversation
        </button>
      </div>
      <div className="chat-messages" aria-live="polite" ref={messagesRef}>
        <p className="chat-message chat-assistant">{welcome}</p>
        {messages.map((entry, index) => (
          <p className={`chat-message chat-${entry.role}`} key={`${entry.role}-${index}`}>
            {entry.role === "assistant" ? <AnswerText text={entry.text} /> : entry.text}
          </p>
        ))}
        {sending && <p className="chat-pending" role="status">Thinking…</p>}
      </div>
      {visibleSuggestions.length > 0 && (
        <section className="chat-suggestions" aria-label="Suggested questions">
          {visibleSuggestions.map((suggestion) => (
            <button disabled={sending} key={suggestion} onClick={() => void ask(suggestion)} type="button">
              {suggestion}
            </button>
          ))}
          {unusedSuggestions.length > 4 && (
            <button aria-expanded={showMore} onClick={() => setShowMore(!showMore)} type="button">
              {showMore ? "Fewer questions" : "More questions"}
            </button>
          )}
        </section>
      )}
      {error && <p className="form-message form-error" role="alert">{error} Use the message form if you need a reply.</p>}
      <form className="chat-form" onSubmit={submit}>
        <label className="visually-hidden" htmlFor="assistant-question">Ask about Sai&apos;s professional profile</label>
        <input
          id="assistant-question"
          maxLength={1000}
          minLength={2}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Ask me anything about Sai’s professional profile..."
          value={question}
        />
        <button aria-label="Send question" className="chat-send" disabled={sending || question.trim().length < 2} type="submit">
          →
        </button>
      </form>
      <p className="assistant-disclosure">
        Questions and recent conversation are sent to Groq. Avoid sharing private information; AI responses may be incomplete.
      </p>
    </section>
  );
}
