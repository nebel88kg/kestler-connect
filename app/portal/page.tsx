import Link from "next/link";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { PortalApproval } from "@/components/portal/PortalApproval";
import { commentPortalPost, portalLogout } from "@/app/portal/actions";
import {
  approvalLabel,
  dayLabel,
  monthCells,
  monthKey,
  monthLabel,
  parseMonth,
  postDay,
  shiftMonth,
  timeLabel,
  weekdayLabels,
  type PortalComment,
  type PortalPost,
} from "@/lib/portal";
import { isPortalConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { cn } from "@/lib/utils";

export default async function PortalPage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string; post?: string; error?: string }>;
}) {
  const params = await searchParams;
  if (!isPortalConfigured()) {
    return (
      <main className="mx-auto max-w-lg px-4 py-24">
        <h1 className="text-3xl">Postingplan</h1>
        <p className="mt-3 text-gray-600">Das Portal ist noch nicht mit der Datenbank verbunden.</p>
      </main>
    );
  }

  const supabase = await createClient();
  const { data: accountData, error: accountError } = await supabase.rpc("portal_account");
  const account = (Array.isArray(accountData) ? accountData[0] : null) as {
    client_name?: string;
  } | null;
  if (accountError || !account?.client_name) {
    await supabase.auth.signOut();
    redirect(
      `/portal/login?error=${encodeURIComponent("Für dieses Konto gibt es kein Kundenportal.")}`
    );
  }

  const { data: postData, error: postError } = await supabase.rpc("portal_posts");
  if (postError) throw new Error(postError.message);
  const posts = (postData ?? []) as PortalPost[];
  const { year, month } = parseMonth(params.month);
  const currentKey = monthKey(year, month);
  const previous = shiftMonth(year, month, -1);
  const next = shiftMonth(year, month, 1);
  const byDay = new Map<string, PortalPost[]>();
  for (const post of posts) {
    const day = postDay(post.deadline);
    if (!day.startsWith(currentKey)) continue;
    const list = byDay.get(day) ?? [];
    list.push(post);
    byDay.set(day, list);
  }
  const monthPosts = posts
    .filter((post) => postDay(post.deadline).startsWith(currentKey))
    .sort((a, b) => a.deadline.localeCompare(b.deadline) || a.title.localeCompare(b.title, "de"));
  const selected = posts.find((post) => post.id === params.post) ?? null;
  const comments = selected ? await loadComments(selected.id) : [];

  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:py-12">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-accent-dark">Kestler Connect</p>
          <h1 className="mt-1 text-3xl sm:text-4xl">Postingplan</h1>
          <p className="mt-2 text-gray-600">{account.client_name}</p>
        </div>
        <form action={portalLogout}>
          <Button type="submit" variant="outline" size="sm">
            Abmelden
          </Button>
        </form>
      </header>

      {params.error ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{params.error}</p>
      ) : null}

      <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-200 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <Link
            href={`/portal?month=${monthKey(previous.year, previous.month)}`}
            className="rounded-full px-3 py-2 text-sm font-semibold text-navy hover:bg-gray-100"
          >
            Zurück
          </Link>
          <h2 className="text-xl capitalize">{monthLabel(year, month)}</h2>
          <Link
            href={`/portal?month=${monthKey(next.year, next.month)}`}
            className="rounded-full px-3 py-2 text-sm font-semibold text-navy hover:bg-gray-100"
          >
            Weiter
          </Link>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-gray-400">
          {weekdayLabels().map((label) => (
            <div key={label} className="py-2">
              {label}
            </div>
          ))}
        </div>
        <div className="grid w-full grid-cols-7 gap-1">
          {monthCells(year, month).map((day, index) => {
            if (!day) return <div key={`empty-${index}`} className="min-h-12 md:min-h-24" />;
            const iso = `${currentKey}-${String(day).padStart(2, "0")}`;
            const dayPosts = byDay.get(iso) ?? [];
            const daySelected = dayPosts.some((post) => post.id === selected?.id);
            const first = dayPosts[0];
            return (
              <div
                key={iso}
                className={cn(
                  "min-h-12 min-w-0 rounded-xl bg-gray-50 md:min-h-24 md:p-2",
                  daySelected && "ring-2 ring-accent"
                )}
              >
                {first ? (
                  <Link
                    href={postHref(currentKey, first.id)}
                    className="flex min-h-12 flex-col items-center justify-center rounded-xl md:hidden"
                  >
                    <span className="text-xs font-semibold text-navy">{day}</span>
                    <span className="mt-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-navy">
                      {dayPosts.length}
                    </span>
                  </Link>
                ) : (
                  <p className="flex min-h-12 items-center justify-center text-xs font-semibold text-gray-400 md:hidden">
                    {day}
                  </p>
                )}
                <div className="hidden md:block">
                  <p className="text-xs font-semibold text-gray-500">{day}</p>
                  <div className="mt-1 grid gap-1">
                    {dayPosts.map((post) => (
                      <Link
                        key={post.id}
                        href={postHref(currentKey, post.id)}
                        className={cn(
                          "block overflow-hidden rounded-lg bg-white px-1.5 py-1 text-left text-[11px] leading-snug ring-1 ring-gray-200 hover:ring-accent",
                          selected?.id === post.id && "ring-accent"
                        )}
                      >
                        <span className="line-clamp-2 font-medium">{post.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {monthPosts.length === 0 ? (
          <p className="mt-4 text-sm text-gray-600">Für diesen Monat ist noch nichts geplant.</p>
        ) : (
          <ul className="mt-4 space-y-2 md:hidden">
            {monthPosts.map((post) => (
              <li key={post.id}>
                <Link
                  href={postHref(currentKey, post.id)}
                  className={cn(
                    "block rounded-xl bg-gray-50 px-3 py-3 ring-1 ring-gray-200",
                    selected?.id === post.id && "bg-white ring-2 ring-accent"
                  )}
                >
                  <p className="text-xs font-semibold text-gray-500">{dayLabel(postDay(post.deadline))}</p>
                  <p className="mt-0.5 font-semibold text-navy">{post.title}</p>
                  <p className="mt-0.5 text-sm text-gray-600">
                    {post.format} · {approvalLabel(post.approval_status)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {selected ? (
        <PostDetail post={selected} comments={comments} month={currentKey} />
      ) : null}
    </main>
  );
}

async function loadComments(postId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("portal_comments", { post_id: postId });
  if (error) return [];
  return (data ?? []) as PortalComment[];
}

function PostDetail({
  post,
  comments,
  month,
}: {
  post: PortalPost;
  comments: PortalComment[];
  month: string;
}) {
  const videoUrl = safeUrl(post.client_video_url);
  const day = postDay(post.deadline);

  return (
    <section id="beitrag" className="scroll-mt-6 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-200 sm:p-6">
      <p className="text-sm text-gray-500">{dayLabel(day)}</p>
      <h2 className="mt-1 text-2xl">{post.title}</h2>
      <p className="mt-2 text-sm text-gray-600">
        {post.format} · {approvalLabel(post.approval_status)}
      </p>
      {videoUrl ? (
        <a
          href={videoUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex font-semibold text-accent-dark underline underline-offset-2"
        >
          Video in Drive öffnen
        </a>
      ) : (
        <p className="mt-4 text-sm text-gray-600">Das Video folgt. Der Termin steht schon im Plan.</p>
      )}

      {videoUrl ? (
        <PortalApproval
          postId={post.id}
          month={month}
          approved={post.approval_status === "approved"}
        />
      ) : null}

      <div className="mt-8">
        <h3 className="text-lg">Kommentare</h3>
        <ul className="mt-3 space-y-3">
          {comments.map((comment) => (
            <li key={comment.id} className="rounded-xl bg-gray-50 px-3 py-2">
              <p className="text-xs text-gray-500">
                {comment.author_name} · {timeLabel(comment.created_at)}
              </p>
              <p className="mt-1 text-sm">{comment.body}</p>
            </li>
          ))}
          {comments.length === 0 ? (
            <li className="text-sm text-gray-600">Noch keine Kommentare.</li>
          ) : null}
        </ul>
        <form action={commentPortalPost} className="mt-4 grid justify-items-start gap-3">
          <input type="hidden" name="post_id" value={post.id} />
          <input type="hidden" name="month" value={month} />
          <label className="grid w-full gap-1.5 text-sm font-semibold text-navy">
            Kommentar
            <textarea
              name="body"
              required
              rows={3}
              className="w-full resize-y rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-normal outline-none focus-visible:border-accent"
            />
          </label>
          <Button type="submit" variant="secondary" size="sm" className="w-fit">
            Kommentar senden
          </Button>
        </form>
      </div>
    </section>
  );
}

function postHref(month: string, postId: string) {
  return `/portal?month=${month}&post=${postId}#beitrag`;
}

function safeUrl(url: string | null) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") return parsed.toString();
  } catch {
    return null;
  }
  return null;
}
