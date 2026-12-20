"use client";

import { deleteConversationAction } from "@/app/admin/chat-actions";

export function DeleteConversationButton({ id }: { id: string }) {
  return (
    <form
      action={deleteConversationAction}
      onSubmit={(event) => {
        if (!window.confirm("Delete this conversation? This cannot be undone.")) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="text-label uppercase tracking-[0.18em] text-faint underline decoration-line underline-offset-4 transition-colors duration-300 hover:text-accent hover:decoration-accent"
      >
        Delete conversation
      </button>
    </form>
  );
}
