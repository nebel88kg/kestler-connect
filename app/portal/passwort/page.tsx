import { Button } from "@/components/ui/Button";
import { setPortalPassword } from "@/app/portal/actions";

export default async function PortalPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-16">
      <p className="text-sm font-semibold text-accent-dark">Kestler Connect</p>
      <h1 className="mt-2 text-3xl">Passwort setzen</h1>
      <p className="mt-3 text-gray-600">
        Lege ein Passwort fest. Damit meldest du dich künftig im Postingplan an.
      </p>
      {error ? (
        <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
      ) : null}
      <form action={setPortalPassword} className="mt-8 grid gap-4">
        <label className="grid gap-1 text-sm font-medium">
          Passwort
          <input
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            className="rounded-xl border border-gray-200 bg-white px-3 py-3"
          />
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Passwort wiederholen
          <input
            name="confirm"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            className="rounded-xl border border-gray-200 bg-white px-3 py-3"
          />
        </label>
        <Button type="submit">Passwort speichern</Button>
      </form>
    </main>
  );
}
