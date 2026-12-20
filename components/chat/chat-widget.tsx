"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { contact, generalEnquiry, mailtoUrl, whatsappUrl } from "@/lib/content/contact";

type UiMessage = {
  role: "user" | "assistant";
  content: string;
};

const STORAGE_KEY = "abumilo-chat-v1";
const MAX_CHARS = 1000;

const STARTERS = [
  "What services does Abumilo offer?",
  "How does a project start?",
  "Can I see recent work?",
  "How do I contact Abumilo?",
] as const;

const WHATSAPP_LINK = whatsappUrl(generalEnquiry.whatsapp);
const EMAIL_LINK = mailtoUrl(generalEnquiry.emailSubject, generalEnquiry.emailBody);

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<UiMessage[]>([]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [handoff, setHandoff] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [restored, setRestored] = useState(false);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  /* Restore the current tab's chat so navigation does not lose the thread. */
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as {
          messages?: unknown;
          conversationId?: unknown;
          handoff?: unknown;
        };
        if (Array.isArray(saved.messages)) {
          const valid = saved.messages.filter(
            (message): message is UiMessage =>
              Boolean(message) &&
              (message.role === "user" || message.role === "assistant") &&
              typeof message.content === "string",
          );
          setMessages(valid.slice(-60));
        }
        if (typeof saved.conversationId === "string") setConversationId(saved.conversationId);
        if (saved.handoff === true) setHandoff(true);
      }
    } catch {
      /* storage can be unavailable in private modes; chat still works */
    }
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      if (messages.length === 0 && !conversationId) {
        sessionStorage.removeItem(STORAGE_KEY);
      } else {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ messages, conversationId, handoff }));
      }
    } catch {
      /* ignore */
    }
  }, [messages, conversationId, handoff, restored]);

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => toggleRef.current?.focus());
  }, []);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  useEffect(() => {
    if (!open) return;
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, sending, handoff, open]);

  const send = useCallback(
    async (rawText: string) => {
      const text = rawText.trim().slice(0, MAX_CHARS);
      if (!text || sending) return;

      setInput("");
      setSending(true);
      setMessages((previous) => [...previous, { role: "user", content: text }]);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text,
            conversationId: conversationId ?? undefined,
            page: window.location.pathname,
          }),
        });
        const data = (await response.json().catch(() => null)) as {
          reply?: string;
          message?: string;
          conversationId?: string;
          handoff?: boolean;
        } | null;

        if (response.ok && typeof data?.reply === "string" && data.reply.trim()) {
          setMessages((previous) => [
            ...previous,
            { role: "assistant", content: data.reply as string },
          ]);
          if (typeof data.conversationId === "string") setConversationId(data.conversationId);
          if (data.handoff === true) setHandoff(true);
        } else {
          const fallback =
            typeof data?.message === "string" && data.message.trim()
              ? data.message
              : "The assistant isn't available right now. Please contact Abumilo directly on WhatsApp or by email.";
          setMessages((previous) => [...previous, { role: "assistant", content: fallback }]);
          setHandoff(true);
          if (typeof data?.conversationId === "string") setConversationId(data.conversationId);
        }
      } catch {
        setMessages((previous) => [
          ...previous,
          {
            role: "assistant",
            content:
              "I couldn't reach the assistant. Please check your connection, or contact Abumilo directly on WhatsApp or by email.",
          },
        ]);
        setHandoff(true);
      } finally {
        setSending(false);
      }
    },
    [conversationId, sending],
  );

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void send(input);
  };

  return (
    <>
      {open ? (
        <section
          id="ai-assistant-panel"
          role="dialog"
          aria-label="AI assistant for Abumilo"
          className="fixed inset-x-0 bottom-0 z-40 flex max-h-[88dvh] flex-col border-t border-line-strong bg-surface shadow-[0_-24px_70px_rgba(0,0,0,0.4)] sm:inset-x-auto sm:bottom-28 sm:right-8 sm:max-h-[min(40rem,calc(100dvh-9rem))] sm:w-[25rem] sm:border sm:shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
        >
          <header className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
            <div>
              <p className="text-label uppercase tracking-[0.18em] text-accent">AI assistant</p>
              <h2 className="mt-2 font-display text-[1.5rem] leading-none text-foreground">
                Ask about working with Abumilo
              </h2>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close chat"
              className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </header>

          <p className="border-b border-line bg-raised px-5 py-2.5 text-[0.72rem] leading-relaxed text-faint">
            Automated answers from this site&rsquo;s content. Not Abumilo himself. Please
            don&rsquo;t share passwords, card details or medical information.
          </p>

          <div
            data-lenis-prevent
            className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 py-5"
            aria-live="polite"
          >
            {messages.length === 0 ? (
              <div className="space-y-4">
                <div className="max-w-[92%] border border-line bg-raised px-4 py-3 text-copy-sm text-foreground">
                  Hello. I&rsquo;m the AI assistant for Abumilo&rsquo;s website. I can explain the
                  services, the process and the work shown here. For a quote, timeline or
                  something specific to you, I&rsquo;ll point you to Abumilo.
                </div>
                <div className="flex flex-wrap gap-2">
                  {STARTERS.map((starter) => (
                    <button
                      key={starter}
                      type="button"
                      disabled={sending}
                      onClick={() => void send(starter)}
                      className="border border-line px-3 py-2 text-left text-[0.78rem] leading-snug text-muted transition-colors duration-300 hover:border-accent hover:text-accent disabled:opacity-60"
                    >
                      {starter}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {messages.map((message, index) => (
              <div
                key={`${index}-${message.role}`}
                className={message.role === "user" ? "flex justify-end" : "flex justify-start"}
              >
                <div
                  data-role={message.role}
                  className={
                    message.role === "user"
                      ? "max-w-[85%] bg-accent px-4 py-3 text-[color:var(--accent-contrast)]"
                      : "max-w-[92%] border border-line bg-raised px-4 py-3 text-foreground"
                  }
                >
                  {message.role === "assistant" ? (
                    <span className="mb-1.5 block text-[0.62rem] uppercase tracking-[0.18em] text-faint">
                      AI assistant
                    </span>
                  ) : null}
                  <p className="whitespace-pre-wrap break-words text-copy-sm">{message.content}</p>
                </div>
              </div>
            ))}

            {sending ? (
              <div className="flex justify-start" role="status" aria-label="Assistant is replying">
                <div className="flex items-center gap-1.5 border border-line bg-raised px-4 py-3.5">
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-faint"
                      style={{ animationDelay: `${dot * 140}ms` }}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {handoff && !sending ? (
              <div className="border border-accent/50 bg-accent/10 p-4">
                <p className="text-label uppercase tracking-[0.18em] text-accent">
                  Talk to Abumilo directly
                </p>
                <p className="mt-2 text-copy-sm text-muted">
                  Continue on WhatsApp or send an email, and Abumilo will reply personally.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-accent px-4 py-2.5 text-label uppercase tracking-[0.18em] text-[color:var(--accent-contrast)] transition-colors duration-300 hover:bg-accent-hover"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={EMAIL_LINK}
                    className="inline-flex items-center justify-center border border-line px-4 py-2.5 text-label uppercase tracking-[0.18em] text-foreground transition-colors duration-300 hover:border-accent hover:text-accent"
                  >
                    Email
                  </a>
                </div>
              </div>
            ) : null}

            <div ref={endRef} />
          </div>

          <form onSubmit={onSubmit} className="border-t border-line bg-surface px-4 pb-4 pt-3">
            <div className="flex items-center gap-2">
              <label htmlFor="ai-chat-input" className="sr-only">
                Message
              </label>
              <input
                id="ai-chat-input"
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                maxLength={MAX_CHARS}
                autoComplete="off"
                placeholder="Ask a question…"
                disabled={sending}
                className="h-12 min-w-0 flex-1 border border-line bg-raised px-3.5 text-body-sm text-foreground outline-none transition-colors duration-300 placeholder:text-faint/70 focus:border-accent disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                aria-label="Send message"
                className="flex h-12 w-12 shrink-0 items-center justify-center bg-accent text-[color:var(--accent-contrast)] transition-colors duration-300 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
            <p className="mt-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[0.7rem] leading-snug text-faint">
              <span>AI replies can be wrong. Check anything important.</span>
              <span>
                Prefer direct?{" "}
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted underline decoration-line underline-offset-2 transition-colors hover:text-accent"
                >
                  WhatsApp
                </a>{" "}
                ·{" "}
                <a
                  href={mailtoUrl(`Hello ${contact.name}`, generalEnquiry.emailBody)}
                  className="text-muted underline decoration-line underline-offset-2 transition-colors hover:text-accent"
                >
                  Email
                </a>
              </span>
            </p>
          </form>
        </section>
      ) : null}

      <button
        ref={toggleRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls="ai-assistant-panel"
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        className={`group fixed bottom-5 right-5 z-40 items-center gap-3 sm:bottom-8 sm:right-8 ${
          open ? "hidden sm:flex" : "flex"
        }`}
      >
        <span className="hidden border border-line bg-surface px-4 py-2.5 text-label uppercase tracking-[0.18em] text-muted shadow-[0_12px_30px_rgba(0,0,0,0.25)] transition-colors duration-300 group-hover:border-accent group-hover:text-accent sm:block">
          {open ? "Close" : "AI assistant"}
        </span>
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-accent/70 bg-accent text-[color:var(--accent-contrast)] shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-[1.03]">
          {open ? (
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path
                d="M4.5 5.5h15v10.5h-8.4L6 20v-4H4.5V5.5Z"
                strokeLinejoin="round"
              />
              <path d="M8.5 9.5h7M8.5 12.5h4.5" strokeLinecap="round" />
            </svg>
          )}
        </span>
      </button>
    </>
  );
}
