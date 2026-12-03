import type { LandingPageProofReference } from "@/content/types";

/**
 * Leichte Referenz-Daten für Proof-Blöcke auf Landingpages (ohne eigene /referenzen-Seite).
 * Nur vom Kunden freigegebene, belegte Fakten – keine Zahlen, keine erfundenen Zitate.
 */

/**
 * WES-CON GmbH, IT-Service & Systemhaus aus Duisburg (wes-con.de).
 * Freigegeben (Jascha, 26.11.2026): Kunden-Neuaufträge gewonnen und Mitarbeitergewinnung umgesetzt.
 * Kein Zitat, kein Logo, kein externer Link – erst nach gesonderter Freigabe ergänzen.
 */
export const wesConReference: LandingPageProofReference = {
  name: "WES-CON GmbH",
  label: "Referenz · IT-Systemhaus aus Duisburg",
  facts: [
    "Mitarbeitergewinnung für WES-CON umgesetzt",
    "Neue Kundenaufträge für WES-CON gewonnen",
  ],
};
