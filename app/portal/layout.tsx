import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Postingplan",
  robots: { index: false, follow: false, nocache: true },
};

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen bg-gray-50 text-anthracite">{children}</div>;
}
