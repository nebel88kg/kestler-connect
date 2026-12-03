"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { approvePortalPost } from "@/app/portal/actions";
import { Button } from "@/components/ui/Button";

export function PortalApproval({
  postId,
  month,
  approved,
}: {
  postId: string;
  month: string;
  approved: boolean;
}) {
  const [changesOpen, setChangesOpen] = useState(false);

  return (
    <div className="mt-5">
      <div className="flex flex-wrap gap-3">
        {approved ? (
          <form action={approvePortalPost}>
            <input type="hidden" name="post_id" value={postId} />
            <input type="hidden" name="month" value={month} />
            <input type="hidden" name="decision" value="pending" />
            <WithdrawButton />
          </form>
        ) : (
          <form action={approvePortalPost}>
            <input type="hidden" name="post_id" value={postId} />
            <input type="hidden" name="month" value={month} />
            <input type="hidden" name="decision" value="approved" />
            <ApproveButton />
          </form>
        )}
        <Button
          type="button"
          variant="outline"
          className="w-fit"
          aria-expanded={changesOpen}
          onClick={() => setChangesOpen((open) => !open)}
        >
          Änderungswunsch
        </Button>
      </div>
      {changesOpen ? (
        <form action={approvePortalPost} className="mt-4 grid max-w-xl justify-items-start gap-3">
          <input type="hidden" name="post_id" value={postId} />
          <input type="hidden" name="month" value={month} />
          <input type="hidden" name="decision" value="changes_requested" />
          <label className="grid w-full gap-1.5 text-sm font-semibold text-navy">
            Was soll geändert werden?
            <textarea
              name="note"
              required
              rows={3}
              autoFocus
              className="w-full resize-y rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-normal outline-none focus-visible:border-accent"
            />
          </label>
          <Button type="submit" variant="outline" className="w-fit">
            Änderungen senden
          </Button>
        </form>
      ) : null}
    </div>
  );
}

function ApproveButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-fit disabled:opacity-100">
      Freigeben
    </Button>
  );
}

function WithdrawButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-fit disabled:opacity-100">
      Freigabe zurücknehmen
    </Button>
  );
}
