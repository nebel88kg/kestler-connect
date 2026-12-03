"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function portalLogin(formData: FormData) {
  const email = text(formData, "email").toLowerCase();
  const password = text(formData, "password");
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    redirect(
      `/portal/login?error=${encodeURIComponent("E-Mail oder Passwort stimmt nicht.")}`
    );
  }

  const { data, error: accountError } = await supabase.rpc("portal_account");
  const accounts = Array.isArray(data) ? data : [];
  if (accountError || accounts.length === 0) {
    await supabase.auth.signOut();
    redirect(
      `/portal/login?error=${encodeURIComponent("Für dieses Konto gibt es kein Kundenportal.")}`
    );
  }
  redirect("/portal");
}

export async function portalLogout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/portal/login");
}

export async function setPortalPassword(formData: FormData) {
  const password = text(formData, "password");
  const confirm = text(formData, "confirm");
  if (password.length < 8) {
    redirect(
      `/portal/passwort?error=${encodeURIComponent("Das Passwort braucht mindestens 8 Zeichen.")}`
    );
  }
  if (password !== confirm) {
    redirect(
      `/portal/passwort?error=${encodeURIComponent("Die Passwörter stimmen nicht überein.")}`
    );
  }
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    redirect(`/portal/passwort?error=${encodeURIComponent("Das Passwort konnte nicht gespeichert werden.")}`);
  }
  redirect("/portal");
}

export async function approvePortalPost(formData: FormData) {
  const postId = text(formData, "post_id");
  const month = text(formData, "month");
  const decision = text(formData, "decision");
  const note = text(formData, "note");
  const supabase = await createClient();
  const { error } = await supabase.rpc("set_post_approval", {
    post_id: postId,
    decision,
    note: note || null,
  });
  const back = portalPostHref(month, postId);
  if (error) {
    redirect(`${back}&error=${encodeURIComponent(cleanError(error.message))}`);
  }
  revalidatePath("/portal");
  redirect(back);
}

export async function commentPortalPost(formData: FormData) {
  const postId = text(formData, "post_id");
  const month = text(formData, "month");
  const body = text(formData, "body");
  const supabase = await createClient();
  const { error } = await supabase.rpc("add_portal_comment", {
    post_id: postId,
    body,
  });
  const back = portalPostHref(month, postId);
  if (error) {
    redirect(`${back}&error=${encodeURIComponent(cleanError(error.message))}`);
  }
  revalidatePath("/portal");
  redirect(back);
}

function portalPostHref(month: string, postId: string) {
  const params = new URLSearchParams();
  if (month) params.set("month", month);
  if (postId) params.set("post", postId);
  return `/portal?${params.toString()}`;
}

function cleanError(message: string) {
  if (message.includes("Die Freigabe ist nicht gesetzt")) return "Diese Freigabe ist schon aufgehoben.";
  if (message.includes("Bitte einen Kommentar")) return "Bitte einen Kommentar schreiben.";
  if (message.includes("Noch kein Video")) return "Für diesen Termin liegt noch kein Video.";
  if (message.includes("zu lang")) return "Der Kommentar ist zu lang.";
  return "Das hat nicht geklappt. Bitte noch einmal versuchen.";
}
