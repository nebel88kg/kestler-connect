import { Button } from "@/components/ui/Button";
import { portalLogin } from "@/app/portal/actions";
import { isPortalConfigured } from "@/lib/supabase/env";

export default async function PortalLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-16">
      <p className="text-sm font-semibold text-accent-dark">Kestler Connect</p>
      <h1 className="mt-2 text-3xl">Postingplan</h1>
      <p className="mt-3 text-gray-600">
        Melde dich an, um die geplanten Beiträge und Videos zu sehen.
      </p>
      {error ? (
        <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
      ) : null}
      {isPortalConfigured() ? (
        <form action={portalLogin} className="mt-8 grid gap-4">
          <label className="grid gap-1 text-sm font-medium">
            E-Mail
            <input
              name="email"
              type="email"
              required
              autoComplete="username"
              className="rounded-xl border border-gray-200 bg-white px-3 py-3"
            />
          </label>
          <label className="grid gap-1 text-sm font-medium">
            Passwort
            <input
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="rounded-xl border border-gray-200 bg-white px-3 py-3"
            />
          </label>
          <Button type="submit">Anmelden</Button>
        </form>
      ) : (
        <p className="mt-8 text-sm text-gray-600">
          Das Portal ist noch nicht mit der Datenbank verbunden.
        </p>
      )}
    </main>
  );
}
