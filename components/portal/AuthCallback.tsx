"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createBrowserSupabase } from "@/lib/supabase/browser";
import { isPortalConfigured } from "@/lib/supabase/env";

const OTP_TYPES = new Set<EmailOtpType>([
  "invite",
  "signup",
  "magiclink",
  "recovery",
  "email",
  "email_change",
]);

export function AuthCallback() {
  const router = useRouter();
  const [message, setMessage] = useState("Anmeldung wird bestätigt…");

  useEffect(() => {
    if (!isPortalConfigured()) {
      setMessage("Das Portal ist noch nicht mit der Datenbank verbunden.");
      return;
    }

    const supabase = createBrowserSupabase();
    const params = new URLSearchParams(window.location.search);
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const code = params.get("code");
    const tokenHash = params.get("token_hash");
    const type = params.get("type");
    const accessToken = hash.get("access_token");
    const refreshToken = hash.get("refresh_token");

    async function finish() {
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (error) return fail();
      } else if (tokenHash && type && OTP_TYPES.has(type as EmailOtpType)) {
        const { error } = await supabase.auth.verifyOtp({
          token_hash: tokenHash,
          type: type as EmailOtpType,
        });
        if (error) return fail();
      } else if (accessToken && refreshToken) {
        const { error } = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        });
        if (error) return fail();
      } else {
        const { data } = await supabase.auth.getSession();
        if (!data.session) {
          router.replace("/portal/login");
          return;
        }
      }
      router.replace("/portal/passwort");
    }

    function fail() {
      router.replace(
        `/portal/login?error=${encodeURIComponent("Der Link ist ungültig oder abgelaufen.")}`
      );
    }

    void finish();
  }, [router]);

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4">
      <p className="text-gray-600">{message}</p>
    </main>
  );
}
