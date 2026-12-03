export type ApprovalStatus = "none" | "pending" | "approved" | "changes_requested";

export type PortalPost = {
  id: string;
  title: string;
  format: string;
  deadline: string;
  client_video_url: string | null;
  approval_status: ApprovalStatus;
};

export type PortalComment = {
  id: string;
  body: string;
  created_at: string;
  author_name: string;
};

const WEEKDAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

export function weekdayLabels() {
  return WEEKDAYS;
}

export function postDay(deadline: string) {
  const match = deadline.match(/^(\d{4}-\d{2}-\d{2})/);
  return match?.[1] ?? deadline.slice(0, 10);
}

export function parseMonth(value: string | undefined, today = new Date()) {
  const match = value?.match(/^(\d{4})-(\d{2})$/);
  if (!match) {
    return { year: today.getFullYear(), month: today.getMonth() + 1 };
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) {
    return { year: today.getFullYear(), month: today.getMonth() + 1 };
  }
  return { year, month };
}

export function monthKey(year: number, month: number) {
  return `${year}-${String(month).padStart(2, "0")}`;
}

export function shiftMonth(year: number, month: number, delta: number) {
  const date = new Date(year, month - 1 + delta, 1);
  return { year: date.getFullYear(), month: date.getMonth() + 1 };
}

export function monthLabel(year: number, month: number) {
  return new Intl.DateTimeFormat("de-DE", { month: "long", year: "numeric" }).format(
    new Date(year, month - 1, 1)
  );
}

export function dayLabel(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(year, month - 1, day));
}

export function timeLabel(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("de-DE", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

/** Monday-first month grid. Null cells are padding. */
export function monthCells(year: number, month: number) {
  const first = new Date(year, month - 1, 1);
  const startOffset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: startOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function approvalLabel(status: ApprovalStatus) {
  if (status === "approved") return "Freigegeben";
  if (status === "changes_requested") return "Änderungen gewünscht";
  if (status === "pending") return "Freigabe offen";
  return "Noch kein Video";
}
