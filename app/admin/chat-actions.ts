"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hasSession } from "@/lib/admin/auth";
import { deleteConversation, isConversationId } from "@/lib/chat/store";

export async function deleteConversationAction(formData: FormData) {
  if (!(await hasSession())) redirect("/admin");

  const id = String(formData.get("id") ?? "");
  if (!isConversationId(id)) redirect("/admin/conversations?error=missing");

  try {
    await deleteConversation(id);
  } catch {
    redirect("/admin/conversations?error=storage");
  }

  revalidatePath("/admin/conversations");
  redirect("/admin/conversations?deleted=1");
}
