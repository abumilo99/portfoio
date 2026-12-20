import Link from "next/link";
import { redirect } from "next/navigation";
import { logoutAction } from "@/app/admin/actions";
import { secondaryButtonClass } from "@/components/admin/ui";
import { hasSession } from "@/lib/admin/auth";
import { alertsConfigured } from "@/lib/chat/email";
import { CHAT_REASON_LABELS, formatChatTime } from "@/lib/chat/format";
import { chatLimits, chatStorageMode, listConversations } from "@/lib/chat/store";
import type { ConversationSummary } from "@/lib/chat/types";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Conversations",
  robots: { index: false, follow: false, nocache: true },
};

type Search = { deleted?: string; error?: string };

function Wordmark() {
  return (
    <Link href="/admin" className="font-display text-[1.2rem] tracking-[0.22em] text-foreground">
      ABUMILO
    </Link>
  );
}

function StoragePanel() {
  const mode = chatStorageMode();
  const limits = chatLimits();

  if (mode.kind === "unavailable") {
    return (
      <div className="mt-8 border border-accent/50 bg-accent/10 px-5 py-4 text-copy-sm text-foreground">
        <span className="text-label uppercase tracking-[0.18em] text-accent">Chat storage missing</span>
        <p className="mt-2">
          {mode.reason} Until it is configured, the public assistant tells visitors it is
          unavailable and shows the WhatsApp and email links instead.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 border border-line bg-raised px-5 py-4 text-copy-sm text-muted">
      <span className="text-label uppercase tracking-[0.18em] text-accent">
        {mode.kind === "local" ? "Local chat storage" : "Upstash Redis"}
      </span>
      <p className="mt-2">
        {mode.kind === "local" ? (
          <>
            Transcripts are written to <code className="text-foreground">data/chats/</code> on
            this machine and are not committed to Git.
          </>
        ) : (
          <>Transcripts are stored in your Upstash Redis database.</>
        )}{" "}
        Conversations older than {limits.retentionDays} days are removed automatically. Daily
        assistant limit: {limits.dailyLimit}; per-visitor limit: {limits.rateLimit} messages per
        ten minutes.
      </p>
      <p className="mt-2">
        {alertsConfigured()
          ? "Email alerts are on. A conversation triggers one alert when the assistant hands off, a visitor asks for a human, or contact details are shared."
          : "Email alerts are off. Add RESEND_API_KEY, CHAT_ALERT_FROM and CHAT_ALERT_TO to turn them on."}
      </p>
    </div>
  );
}

function Flags({ reasons }: { reasons: ConversationSummary["reasons"] }) {
  if (reasons.length === 0) return null;
  return (
    <span className="flex flex-wrap gap-2">
      {reasons.map((reason) => (
        <span
          key={reason}
          className="border border-accent/50 bg-accent/10 px-2.5 py-1 text-label uppercase tracking-[0.18em] text-accent"
        >
          {CHAT_REASON_LABELS[reason] ?? reason}
        </span>
      ))}
    </span>
  );
}

export default async function ConversationsPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  if (!(await hasSession())) redirect("/admin");

  const params = await searchParams;
  const mode = chatStorageMode();

  let conversations: ConversationSummary[] = [];
  let failed = false;
  if (mode.kind !== "unavailable") {
    try {
      conversations = await listConversations();
    } catch {
      failed = true;
      console.error("[admin] could not list conversations");
    }
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10 md:py-16">
      <header className="flex flex-wrap items-start justify-between gap-6 border-b border-line pb-8">
        <div>
          <Wordmark />
          <p className="mt-6 text-label uppercase tracking-[0.18em] text-accent">AI assistant</p>
          <h1 className="mt-4 font-display text-h2 text-foreground">Conversations.</h1>
          <p className="mt-3 max-w-prose text-copy-sm text-muted">
            Every chat visitors have with the website assistant, newest first. Open a conversation
            to read the transcript or remove it.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/admin" className={secondaryButtonClass}>
            Projects
          </Link>
          <form action={logoutAction}>
            <button type="submit" className={secondaryButtonClass}>
              Sign out
            </button>
          </form>
        </div>
      </header>

      <StoragePanel />

      {params.deleted ? (
        <p className="mt-6 border border-accent/50 bg-accent/10 px-4 py-3 text-copy-sm text-foreground">
          Conversation deleted.
        </p>
      ) : null}

      {params.error === "storage" ? (
        <p className="mt-6 border border-accent/50 bg-accent/10 px-4 py-3 text-copy-sm text-foreground">
          Chat storage could not be reached, so nothing was deleted.
        </p>
      ) : null}

      {params.error === "missing" ? (
        <p className="mt-6 border border-accent/50 bg-accent/10 px-4 py-3 text-copy-sm text-foreground">
          That conversation could not be found.
        </p>
      ) : null}

      {failed ? (
        <p
          role="alert"
          className="mt-6 border border-accent/50 bg-accent/10 px-4 py-3 text-copy-sm text-foreground"
        >
          Chat storage could not be reached. Check the Upstash credentials or the server log.
        </p>
      ) : null}

      {mode.kind !== "unavailable" && !failed ? (
        <>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-label uppercase tracking-[0.18em] text-faint">
              {conversations.length} {conversations.length === 1 ? "conversation" : "conversations"}
            </h2>
          </div>

          {conversations.length === 0 ? (
            <p className="mt-6 border border-line px-5 py-8 text-copy-sm text-muted">
              No conversations yet. When a visitor uses the AI assistant on the public site, the
              transcript appears here.
            </p>
          ) : (
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {conversations.map((conversation) => (
                <li key={conversation.id} className="py-6">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-3">
                        <Flags reasons={conversation.reasons} />
                      </div>
                      <p className="mt-3 break-words font-display text-h4 text-foreground">
                        {conversation.preview || "(no message)"}
                      </p>
                      <p className="mt-2 text-copy-sm text-faint">
                        {conversation.messageCount}{" "}
                        {conversation.messageCount === 1 ? "message" : "messages"} ·{" "}
                        {formatChatTime(conversation.updatedAt)} · from{" "}
                        <code className="text-muted">{conversation.page ?? "unknown page"}</code>
                      </p>
                      {conversation.contact?.email || conversation.contact?.phone ? (
                        <p className="mt-2 break-words text-copy-sm text-muted">
                          Contact shared:{" "}
                          <span className="text-foreground">
                            {[conversation.contact.email, conversation.contact.phone]
                              .filter(Boolean)
                              .join(" · ")}
                          </span>
                        </p>
                      ) : null}
                    </div>

                    <Link
                      href={`/admin/conversations/${conversation.id}`}
                      className="shrink-0 text-label uppercase tracking-[0.18em] text-accent transition-colors hover:text-foreground"
                    >
                      Open transcript
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : null}

      <p className="mt-10 text-copy-sm text-faint">
        Conversations can include personal details a visitor typed. Handle them the way you would
        an email, and delete anything you no longer need.
      </p>
    </main>
  );
}
