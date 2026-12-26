"use client";

import { useState, type FormEvent } from "react";

type ChatMessage = { role: "user" | "assistant"; text: string };
type ChatResult = { answer?: string; detail?: string };

const suggestions = [
  "Summarize C++ / Qt experience",
  "Java & Spring Boot projects?",
];

export function AssistantChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Ask about Sai's 2.5 years in C++/Qt automotive HUD systems, his project work, or Java & Spring Boot learning.",
    },
  ]);
  const [question, setQuestion] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function ask(value: string) {
    const message = value.trim();
    if (message.length < 2 || sending) {
      return;
    }
    setQuestion("");
    setError("");
    setMessages((current) => [...current, { role: "user", text: message }]);
    setSending(true);

    try {
      const response = await fetch("/api/v1/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      let result: ChatResult = {};
      if (response.headers.get("content-type")?.includes("application/json")) {
        result = await response.json();
      }
      if (!response.ok) {
        setError(
          typeof result.detail === "string"
            ? result.detail
            : `Assistant unavailable (HTTP ${response.status}).`,
        );
      } else if (result.answer) {
        setMessages((current) => [
          ...current,
          { role: "assistant", text: result.answer ?? "" },
        ]);
      }
    } catch (requestError) {
      if (!(requestError instanceof TypeError)) {
        throw requestError;
      }
      setError("The assistant service could not be reached. Please try again.");
    } finally {
      setSending(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void ask(question);
  }

  return (
    <section className="assistant-card" aria-labelledby="assistant-title">
      <div className="assistant-heading">
        <div>
          <p className="eyebrow">Optional AI assistant</p>
          <h2 id="assistant-title">Ask me about my work</h2>
        </div>
        <span className="assistant-icon" aria-hidden="true">✳</span>
      </div>
      <div className="chat-messages" aria-live="polite">
        {messages.map((entry, index) => (
          <p
            className={`chat-message chat-${entry.role}`}
            key={`${entry.role}-${index}`}
          >
            {entry.text}
          </p>
        ))}
        {sending && <p className="chat-pending">Thinking…</p>}
      </div>
      <div className="chat-suggestions">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            onClick={() => void ask(suggestion)}
            type="button"
          >
            {suggestion}
          </button>
        ))}
      </div>
      {error && (
        <p className="form-message form-error" role="alert">
          {error} Use the message form if you need a reply.
        </p>
      )}
      <form className="chat-form" onSubmit={submit}>
        <label className="visually-hidden" htmlFor="assistant-question">
          Ask a question about Sai&apos;s work
        </label>
        <input
          id="assistant-question"
          maxLength={1000}
          minLength={2}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Ask a recruiter question..."
          value={question}
        />
        <button
          aria-label="Send question"
          className="chat-send"
          disabled={sending || question.trim().length < 2}
          type="submit"
        >
          →
        </button>
      </form>
      <p className="assistant-disclosure">
        AI responses use approved portfolio content and may be incomplete.
      </p>
    </section>
  );
}
