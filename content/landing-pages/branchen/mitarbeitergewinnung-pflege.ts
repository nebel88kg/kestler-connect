import type { LandingPage } from "@/content/types";
import { wesConReference } from "@/content/client-references";

export const mitarbeitergewinnungPflege: LandingPage = {
  slug: "pflege",
  path: "/leistungen/mitarbeitergewinnung/pflege",
  category: "mitarbeitergewinnung",
  meta: {
    title: "Pflegekräfte gewinnen mit Social Recruiting",
    description:
      "Pflegekräfte gewinnen: Recruiting für Pflegedienste und Pflegeeinrichtungen über Instagram, Facebook und Meta Ads – mit echten Einblicken und schneller Rückmeldung. Kostenloses Strategiegespräch.",
    keywords: [
      "pflegekräfte gewinnen",
      "mitarbeitergewinnung pflege",
      "pflegefachkräfte finden",
      "recruiting pflegedienst",
      "social recruiting pflege",
      "personal pflegedienst finden",
    ],
  },
  hero: {
    headline: "Pflegekräfte gewinnen: Recruiting für Pflegedienste und Pflegeeinrichtungen",
    subheadline:
      "Wir zeigen Ihren Arbeitsalltag so, wie er ist, schalten Recruiting-Anzeigen auf Instagram und Facebook und sorgen dafür, dass Bewerbungen schnell bei Ihnen ankommen.",
  },
  conversion: {
    heroLayout: "form",
    openSections: true,
    heroPoints: [
      "Für ambulante und stationäre Pflege",
      "Ansprache von Fachkräften, Assistenz, Azubis und Wiedereinsteigenden",
      "Bewerbung in wenigen Schritten, auch per WhatsApp",
    ],
    ctaLabel: "Kostenloses Strategiegespräch",
    formTitle: "Jetzt kostenloses Strategiegespräch sichern",
    formTopicPlaceholder: "z. B. Pflegedienst, gesuchte Stellen",
    offer: {
      title: "Kostenloses Strategiegespräch: Das bekommen Sie",
      intro:
        "Wir schauen uns Ihre offenen Stellen, Ihren Auftritt als Arbeitgeber und den Weg vom Klick bis zum Rückruf an – ehrlich und ohne Verkaufsdruck.",
      items: [
        "Einschätzung Ihrer Stellenanzeigen und Ihres Profils",
        "Welche Gruppe zuerst: Fachkräfte, Assistenz, Azubis oder Wiedereinsteigende",
        "Was Ihren Dienst von anderen unterscheidet",
        "Ehrliche Budgetorientierung",
      ],
      closing: "Unverbindlich – danach entscheiden Sie in Ruhe, ob und wie es weitergeht.",
    },
    proof: {
      title: "Echte Referenz, echte Stimmen",
      reference: wesConReference,
      reviewAuthors: ["Niklas Pribil", "K.M.P."],
    },
    scope: {
      title: "Das übernehmen wir für Sie",
      items: [
        "Arbeitgeber-Botschaft: Dienstplan, Team, Leitung – was bei Ihnen wirklich stimmt",
        "Fotos und Kurzvideos aus dem Arbeitsalltag, ohne Pflegebedürftige",
        "Recruiting-Anzeigen auf Instagram und Facebook",
        "Kurzer Bewerbungsweg per Formular oder WhatsApp",
        "Eigene Ansprache für Wiedereinsteigende und Teilzeit",
        "Weiterleitung der Bewerbungen und Auswertung",
      ],
    },
    showProblemsInline: true,
    hideCityCluster: true,
    clusterLinks: {
      label: "Mitarbeitergewinnung auch für:",
      links: [
        { name: "Handwerk", href: "/leistungen/mitarbeitergewinnung/handwerk" },
        { name: "Arztpraxen", href: "/leistungen/mitarbeitergewinnung/arztpraxen" },
      ],
    },
  },
  intro: {
    title: "Wen Pflegedienste und Einrichtungen erreichen wollen",
    paragraphs: [
      "Gesucht werden vor allem Pflegefachkräfte, Pflegeassistenz und Pflegehelfer, Auszubildende und Quereinsteiger. Eine eigene Gruppe sind Wiedereinsteigende, etwa nach der Elternzeit, und ehemalige Mitarbeitende.",
      "Pflegekräfte wechseln selten wegen eines Slogans. Sie achten darauf, wie verlässlich der Dienstplan ist, wie das Team miteinander umgeht und ob die Leitung erreichbar ist. Genau das sollte Ihr Auftritt zeigen.",
      "Mehr Hintergrund lesen Sie im Ratgeber [Pflegekräfte gewinnen über Social Media](/blog/pflegekraefte-gewinnen-social-media).",
    ],
  },
  audience: {
    title: "Für welche Einrichtungen sich das eignet",
    paragraphs: [
      "Für Pflegedienste und Einrichtungen, die Fachkräfte, Assistenz oder Auszubildende suchen und als Arbeitgeber sichtbarer werden wollen.",
    ],
    points: [
      "Ambulante Pflegedienste",
      "Tagespflege",
      "Stationäre Pflegeeinrichtungen",
      "Träger mit mehreren Standorten",
    ],
  },
  extraSections: [
    {
      title: "Formate und Botschaften für die Pflege",
      paragraphs: [
        "Die stärksten Inhalte zeigen, wie die Arbeit bei Ihnen organisiert ist – nicht nur, dass Pflege sinnvoll ist. Das wissen Pflegekräfte schon.",
      ],
      points: [
        "Teammitglieder erzählen, warum sie bei Ihnen bleiben",
        "Ein Blick in Tourenplanung, Dienstplan oder Übergabe",
        "Fakten in der Anzeige: Arbeitszeitmodelle, Dienstwagen, Fortbildung – nur was stimmt",
        "Eigene Anzeige für Wiedereinsteigende und Teilzeit",
        "Die Pflegedienstleitung stellt sich selbst vor",
        "Bewerbung in wenigen Schritten, Rückruf statt langer Wartezeit",
      ],
    },
    {
      title: "Rechtliches und Plattformregeln",
      paragraphs: [
        "**Meta:** Stellenanzeigen, die in Deutschland laufen, gehören in die Sonderkategorie „Beschäftigung“. Alter und Geschlecht lassen sich nicht eingrenzen, Orte nur mit Mindestradius. Die Anzeige muss also selbst klar machen, wen Sie suchen – etwa „Pflegefachkraft für die Frühtour“.",
        "**Schweigepflicht und Datenschutz:** Pflegebedürftige, Angehörige, Wohnungen oder Dokumentation gehören nicht in Recruiting-Inhalte. Mitarbeitende zeigen wir nur mit ihrer Einwilligung.",
        "**AGG:** Stellenanzeigen diskriminierungsfrei formulieren, „(m/w/d)“ ergänzen, keine Altersvorgaben.",
        "**Angaben in Anzeigen:** Gehalt, Zuschläge oder Zusatzleistungen nennen wir nur, wenn sie für Ihren Dienst zutreffen.",
        "Unsere Einordnung dient der Orientierung und ersetzt keine Rechtsberatung.",
      ],
    },
  ],
  serviceArea: {
    title: "Betreut aus Duisburg",
    paragraphs: [
      "Wir betreuen Pflegedienste und Einrichtungen im Ruhrgebiet und am Niederrhein. Aufnahmen planen wir so, dass Touren und Versorgung nicht gestört werden.",
    ],
  },
  problem: {
    title: "Typische Ausgangslage in der Pflege",
    points: [
      "Stellen bleiben lange offen, Bewerbungen kommen nur vereinzelt",
      "Stellenanzeigen klingen wie bei jedem anderen Pflegedienst",
      "Gute Pflegekräfte sind in Arbeit und haben mehrere Optionen",
      "Rückmeldungen dauern, weil die Leitung selbst mitpflegt",
      "Ehemalige und Wiedereinsteigende werden nicht gezielt angesprochen",
    ],
  },
  solution: {
    title: "Recruiting mit System für Pflegedienste",
    content:
      "Wir arbeiten heraus, was Ihren Dienst als Arbeitgeber ausmacht, zeigen den Alltag mit echten Bildern, schalten Recruiting-Anzeigen und richten die Weiterleitung so ein, dass Bewerbungen nicht liegen bleiben.",
  },
  benefits: [
    { title: "Ehrliches Bild", description: "Ihr Team und Ihr Alltag statt Stockfotos.", icon: "video" },
    { title: "Klare Zielgruppen", description: "Fachkräfte, Assistenz, Azubis und Rückkehrer getrennt angesprochen.", icon: "target" },
    { title: "Schnelle Rückmeldung", description: "Bewerbungen landen sofort bei der richtigen Person.", icon: "refresh" },
    { title: "Nachvollziehbar", description: "Sie sehen, welche Anzeige Bewerbungen bringt.", icon: "chart" },
    { title: "Regeln im Blick", description: "Schweigepflicht, AGG und Meta-Vorgaben mitgedacht.", icon: "shield" },
    { title: "Persönlich betreut", description: "Ein fester Ansprechpartner: Jascha Kestler.", icon: "users" },
  ],
  process: [
    { step: 1, title: "Strategiegespräch", description: "Offene Stellen, Zielgruppen und Ausgangslage klären – kostenlos." },
    { step: 2, title: "Arbeitgeber-Profil", description: "Was bei Ihnen stimmt – Dienstplan, Team, Leitung – in klare Texte gebracht." },
    { step: 3, title: "Inhalte und Anzeigen", description: "Bilder und Videos aus dem Alltag, Anzeigen in der Sonderkategorie Beschäftigung." },
    { step: 4, title: "Rückmeldung und Auswertung", description: "Bewerbungen sofort weiterleiten, Rückruf organisieren, Anzeigen nachschärfen." },
  ],
  references: [],
  relatedHubs: [
    {
      title: "Mitarbeitergewinnung",
      href: "/leistungen/mitarbeitergewinnung",
      description: "Social Recruiting im Überblick.",
    },
    {
      title: "Meta Ads Agentur",
      href: "/leistungen/meta-ads",
      description: "Instagram- und Facebook-Anzeigen für Ihre Stellen.",
    },
    {
      title: "Social Media Agentur",
      href: "/leistungen/social-media",
      description: "Ein Profil, das Pflegekräfte überzeugt.",
    },
    {
      title: "Social Media für Pflegedienste",
      href: "/blog/social-media-fuer-pflegedienste",
      description: "Ratgeber für Ihren Auftritt.",
    },
  ],
  faq: [
    {
      question: "Wie erreichen wir Pflegekräfte, die schon eine Stelle haben?",
      answer:
        "Mit Anzeigen im Feed von Instagram und Facebook, die konkret zeigen, was bei Ihnen anders ist: Dienstplan, Team, Leitung. Wechselbereite reagieren eher auf Fakten als auf Floskeln wie „familiäres Team“.",
    },
    {
      question: "Dürfen wir Pflegebedürftige in Videos zeigen?",
      answer:
        "Für Recruiting raten wir davon ab. Schon wegen Schweigepflicht und Datenschutz gehören Pflegebedürftige, Wohnungen und Dokumentation nicht in Anzeigen. Zeigen Sie Ihr Team, Fahrzeuge, Büro und Übergaben.",
    },
    {
      question: "Wie wichtig ist die Reaktionszeit auf Bewerbungen?",
      answer:
        "Sehr wichtig, denn gute Pflegekräfte haben oft mehrere Optionen. Wir richten die Weiterleitung so ein, dass Bewerbungen sofort bei der zuständigen Person landen, und empfehlen einen zeitnahen Rückruf.",
    },
    {
      question: "Lohnt es sich, ehemalige Mitarbeitende anzusprechen?",
      answer:
        "Oft ja. Wer Ihren Dienst kennt und wegen Familie pausiert hat, ist eine eigene Zielgruppe. Dafür eignen sich eigene Inhalte zu Teilzeit und Wiedereinstieg – sofern Sie solche Modelle anbieten.",
    },
    {
      question: "Eignet sich Social Recruiting auch für Azubis in der Pflege?",
      answer:
        "Ja, mit einer Einschränkung: Recruiting-Anzeigen bei Meta richten sich an Erwachsene. Für jüngere Interessierte zählen Ihr Profil, Einblicke von Azubis und Kontakte zu Schulen.",
    },
    {
      question: "Wie läuft das kostenlose Strategiegespräch ab?",
      answer:
        "Sie sprechen direkt mit Jascha Kestler, persönlich oder per Video. Wir klären offene Stellen und Ausgangslage, Sie bekommen eine ehrliche Einschätzung – unverbindlich.",
    },
  ],
};
