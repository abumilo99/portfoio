import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { DeleteConversationButton } from "@/components/admin/delete-conversation-button";
import { secondaryButtonClass } from "@/components/admin/ui";
import { hasSession } from "@/lib/admin/auth";
import { CHAT_REASON_LABELS, formatChatTime } from "@/lib/chat/format";
import { chatStorageMode, isConversationId, readConversation } from "@/lib/chat/store";
import type { Conversation } from "@/lib/chat/types";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Conversation",
  robots: { index: false, follow: false, nocache: true },
};

function AlertStatus({ conversation }: { conversation: Conversation }) {
  if (!conversation.alertedAt) {
    return (
      <p className="text-copy-sm text-faint">
        No email alert was triggered for this conversation. Alerts fire once when the assistant
        hands off, a visitor asks for a human, or contact details are shared.
      </p>
    );
  }

  if (conversation.alertStatus === "sent") {
    return (
      <p className="text-copy-sm text-muted">
        Email alert sent {formatChatTime(conversation.alertedAt)}.
      </p>
    );
  }

  if (conversation.alertStatus === "skipped") {
    return (
      <p className="text-copy-sm text-muted">
        An email alert was due {formatChatTime(conversation.alertedAt)}, but Resend is not
        configured so nothing was sent. Set RESEND_API_KEY, CHAT_ALERT_FROM and CHAT_ALERT_TO.
      </p>
    );
  }

  return (
    <p className="text-copy-sm text-muted">
      An email alert was attempted {formatChatTime(conversation.alertedAt)} but failed. Check the
      server log and your Resend dashboard.
    </p>
  );
}

export default async function ConversationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await hasSession())) redirect("/admin");

  const { id } = await params;
  if (!isConversationId(id)) notFound();

  const mode = chatStorageMode();
  if (mode.kind === "unavailable") {
    return (
      <main className="mx-auto w-full max-w-3xl px-6 py-16">
        <p className="text-label uppercase tracking-[0.18em] text-accent">Chat storage missing</p>
        <h1 className="mt-4 font-display text-h2 text-foreground">Transcript unavailable.</h1>
        <p className="mt-4 text-copy-sm text-muted">{mode.reason}</p>
        <Link href="/admin/conversations" className={`${secondaryButtonClass} mt-8`}>
          Back to conversations
        </Link>
      </main>
    );
  }

  let conversation: Conversation | null = null;
  let failed = false;
  try {
    conversation = await readConversation(id);
  } catch {
    failed = true;
  }

  if (failed) {
    return (
      <main className="mx-auto w-full max-w-3xl px-6 py-16">
        <p className="text-label uppercase tracking-[0.18em] text-accent">Storage error</p>
        <h1 className="mt-4 font-display text-h2 text-foreground">Could not load this transcript.</h1>
        <p className="mt-4 text-copy-sm text-muted">
          Chat storage could not be reached. Check the Upstash credentials or the server log.
        </p>
        <Link href="/admin/conversations" className={`${secondaryButtonClass} mt-8`}>
          Back to conversations
        </Link>
      </main>
    );
  }

  if (!conversation) notFound();

  const contact = conversation.contact;
  const contactLine = [contact?.email, contact?.phone].filter(Boolean).join(" · ");

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-10 md:py-16">
      <Link
        href="/admin/conversations"
        className="text-label uppercase tracking-[0.18em] text-faint transition-colors hover:text-accent"
      >
        &larr; All conversations
      </Link>

      <header className="mt-8 border-b border-line pb-8">
        <div className="flex flex-wrap items-center gap-2">
          {conversation.reasons.map((reason) => (
            <span
              key={reason}
              className="border border-accent/50 bg-accent/10 px-2.5 py-1 text-label uppercase tracking-[0.18em] text-accent"
            >
              {CHAT_REASON_LABELS[reason] ?? reason}
            </span>
          ))}
        </div>
        <h1 className="mt-5 font-display text-h2 text-foreground">Conversation.</h1>
        <dl className="mt-6 grid gap-x-8 gap-y-3 text-copy-sm sm:grid-cols-2">
          <div>
            <dt className="text-label uppercase tracking-[0.18em] text-faint">Started</dt>
            <dd className="mt-1.5 text-foreground">{formatChatTime(conversation.createdAt)}</dd>
          </div>
          <div>
            <dt className="text-label uppercase tracking-[0.18em] text-faint">Last activity</dt>
            <dd className="mt-1.5 text-foreground">{formatChatTime(conversation.updatedAt)}</dd>
          </div>
          <div>
            <dt className="text-label uppercase tracking-[0.18em] text-faint">Page</dt>
            <dd className="mt-1.5 break-all text-foreground">{conversation.page ?? "Unknown"}</dd>
          </div>
          <div>
            <dt className="text-label uppercase tracking-[0.18em] text-faint">Contact shared</dt>
            <dd className="mt-1.5 break-all text-foreground">{contactLine || "None"}</dd>
          </div>
        </dl>
        <div className="mt-5">
          <AlertStatus conversation={conversation} />
        </div>
      </header>

      <ol className="divide-y divide-line border-b border-line">
        {conversation.messages.map((message, index) => (
          <li key={`${index}-${message.at}`} className="py-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span
                className={
                  message.role === "user"
                    ? "text-label uppercase tracking-[0.18em] text-accent"
                    : "text-label uppercase tracking-[0.18em] text-faint"
                }
              >
                {message.role === "user" ? "Visitor" : "AI assistant"}
              </span>
              <time className="text-copy-sm text-faint">{formatChatTime(message.at)}</time>
            </div>
            <p className="mt-3 whitespace-pre-wrap break-words text-body-sm text-foreground">
              {message.content}
            </p>
          </li>
        ))}
      </ol>

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-6">
        <DeleteConversationButton id={conversation.id} />
        <Link href="/admin/conversations" className={secondaryButtonClass}>
          All conversations
        </Link>
      </footer>
    </main>
  );
}
