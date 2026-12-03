import type { LandingPage } from "@/content/types";
import { wesConReference } from "@/content/client-references";

export const mitarbeitergewinnungHub: LandingPage = {
  slug: "mitarbeitergewinnung",
  path: "/leistungen/mitarbeitergewinnung",
  category: "mitarbeitergewinnung",
  meta: {
    title: "Mitarbeiter finden Duisburg | Social Recruiting | Kestler Connect",
    description:
      "Mitarbeitergewinnung in Duisburg, im Ruhrgebiet und am Niederrhein: Social Recruiting und Recruiting Ads auf Instagram, TikTok und Meta – für KMU mit Fachkräftebedarf.",
    keywords: [
      "mitarbeiter finden duisburg",
      "social recruiting",
      "recruiting ads",
      "mitarbeitergewinnung moers",
      "mitarbeitergewinnung",
      "mitarbeiter finden",
      "fachkraefte gewinnen",
      "instagram recruiting",
      "tiktok recruiting",
    ],
  },
  hero: {
    headline: "Mitarbeiter finden in Duisburg, Ruhrgebiet & Niederrhein – passende Bewerber statt Zufallstreffer",
    subheadline:
      "Social Recruiting und Recruiting Ads für KMU – sichtbar als Arbeitgeber, gezielt über Instagram, TikTok und Google.",
  },
  conversion: {
    heroLayout: "form",
    openSections: true,
    heroPoints: [
      "Recruiting Ads auf Instagram, Facebook und TikTok",
      "Klare Arbeitgeber-Botschaft statt Floskeln",
      "Einfacher Bewerbungsweg, auch per WhatsApp",
    ],
    ctaLabel: "Kostenloses Strategiegespräch",
    formTitle: "Jetzt kostenloses Strategiegespräch sichern",
    formTopicPlaceholder: "z. B. offene Stelle oder Branche",
    offer: {
      title: "Kostenloses Strategiegespräch: Das bekommen Sie",
      intro:
        "Wir schauen uns Ihre offenen Stellen, Ihren Auftritt als Arbeitgeber und Ihren Bewerbungsweg an – ehrlich und ohne Verkaufsdruck.",
      items: [
        "Einschätzung Ihrer Ausgangslage als Arbeitgeber",
        "Welche Kanäle für Ihre Stellen sinnvoll sind – und welche nicht",
        "Die nächsten Schritte, konkret und umsetzbar",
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
        "Arbeitgeber-Botschaft: Warum bei Ihnen arbeiten?",
        "Recruiting Ads auf Instagram und Facebook",
        "Kurze Video-Formate für Instagram und TikTok",
        "Stellen-Landingpage mit einfachem Bewerbungsweg",
        "Stellenanzeigen verständlich formulieren",
        "Auswertung von Bewerbungen und Kosten",
      ],
    },
    showProblemsInline: true,
    clusterLinks: {
      label: "Mitarbeitergewinnung nach Branche:",
      links: [
        { name: "Handwerk", href: "/leistungen/mitarbeitergewinnung/handwerk" },
        { name: "Pflege", href: "/leistungen/mitarbeitergewinnung/pflege" },
        { name: "Arztpraxen", href: "/leistungen/mitarbeitergewinnung/arztpraxen" },
      ],
    },
  },
  intro: {
    title: "Mitarbeiter gewinnen über Instagram, TikTok und Ads",
    paragraphs: [
      "Klassische Stellenanzeigen reichen oft nicht. Über Meta Recruiting Ads (Instagram & Facebook), TikTok-Formate und Google erreichen Sie Bewerber dort, wo sie unterwegs sind – regional und messbar.",
      "Wir verbinden Recruiting-Kampagnen mit [Social Media](/leistungen/social-media) und klaren Landingpages – als Teil von [Performance Marketing](/leistungen/performance-marketing).",
    ],
  },
  audience: {
    title: "Für wen eignet sich Social Recruiting?",
    paragraphs: [
      "Für kleine und mittlere Unternehmen mit Fachkräftebedarf, die Bewerber in Duisburg, Moers und Umgebung ansprechen und als Arbeitgeber sichtbar werden wollen.",
    ],
    points: [
      "KMU mit Fachkräftebedarf",
      "Dienstleister und Handel vor Ort",
      "Unternehmen mit mehreren offenen Stellen",
      "Arbeitgeber, die ihr Profil professionalisieren wollen",
      "Teams ohne große HR-Marketing-Kapazität",
    ],
  },
  extraSections: [
    {
      title: "Mitarbeitergewinnung nach Branche",
      paragraphs: [
        "Jede Branche hat eigene Zielgruppen, Formate und Regeln. Für diese Branchen haben wir die Besonderheiten auf eigenen Seiten zusammengefasst:",
        "[Mitarbeitergewinnung im Handwerk](/leistungen/mitarbeitergewinnung/handwerk) – Azubis, Gesellen und Meister erreichen.",
        "[Pflegekräfte gewinnen](/leistungen/mitarbeitergewinnung/pflege) – Recruiting für Pflegedienste und Einrichtungen.",
        "[MFA und Ärzte finden](/leistungen/mitarbeitergewinnung/arztpraxen) – Recruiting für Arztpraxen.",
      ],
    },
  ],
  serviceArea: {
    title: "Einzugsgebiet – vor Ort & digital",
    paragraphs: [
      "Mitarbeitergewinnung und Recruiting Ads für Duisburg und Moers sowie den Umkreis – mit regionalem Targeting.",
    ],
    points: [
      "Duisburg",
      "Moers",
      "Oberhausen",
      "Mülheim an der Ruhr",
      "Krefeld",
      "Düsseldorf / Ruhrgebiet & NRW",
    ],
  },
  problem: {
    title: "Wenn Bewerbungen ausbleiben",
    points: [
      "Zu wenige oder unpassende Bewerbungen",
      "Stellenanzeigen ohne Reichweite",
      "Schwaches oder unglaubwürdiges Arbeitgeber-Profil",
      "Keine klaren Benefits und Bewerbungswege",
      "Hoher Zeitaufwand ohne System",
    ],
  },
  solution: {
    title: "Recruiting mit Marketing-System",
    content:
      "Wir schärfen Ihre Arbeitgeber-Botschaft, schalten gezielte Recruiting Ads auf Instagram, TikTok/Meta und ggf. Google, bauen einfache Bewerbungswege und sorgen für einen professionellen Auftritt parallel zur Kampagne.",
  },
  benefits: [
    {
      title: "Regionale Reichweite",
      description: "Bewerber in Ihrem Einzugsgebiet gezielt ansprechen.",
      icon: "map",
    },
    {
      title: "Instagram & TikTok",
      description: "Recruiting Ads und kurze Formate dort, wo Fachkräfte scrollen.",
      icon: "social",
    },
    {
      title: "Klare Botschaft",
      description: "Warum bei Ihnen arbeiten – verständlich und greifbar.",
      icon: "target",
    },
    {
      title: "Schnelle Kampagnen",
      description: "Meta Recruiting Ads können Stellen zeitnah sichtbar machen.",
      icon: "rocket",
    },
    {
      title: "Einfache Bewerbung",
      description: "Niedrige Hürden statt komplizierter Formulare.",
      icon: "check",
    },
    {
      title: "Messbarkeit",
      description: "Bewerbungen und Kosten nachvollziehbar steuern.",
      icon: "chart",
    },
  ],
  results: {
    title: "Welche Ergebnisse sind realistisch?",
    paragraphs: [
      "Ziel sind mehr passende Bewerbungen und ein professionellerer Arbeitgeber-Eindruck – abhängig von Region, Stelle und Angebot.",
      "Ein glaubwürdiger Online-Auftritt hilft immer: wie bei [SecPro Bildungszentrum](/referenzen/secpro-bildungszentrum), [Golfclub Raffelberg](/referenzen/golfclub-raffelberg) und [DnM](/referenzen/dnm) – starke Präsenz als Grundlage für Kampagnen.",
    ],
    points: [
      "Mehr Sichtbarkeit als Arbeitgeber",
      "Gezieltere Ansprache potenzieller Bewerber",
      "Klarere Stellen- und Benefit-Kommunikation",
      "Schnellere Kampagnenstarts",
      "Nachvollziehbare Bewerbungseingänge",
    ],
  },
  process: [
    { step: 1, title: "Briefing", description: "Stelle, Zielgruppe und Benefits klären." },
    { step: 2, title: "Kreativ", description: "Anzeigen, Texte und Landingpage." },
    { step: 3, title: "Launch", description: "Kampagnen regional ausspielen." },
    { step: 4, title: "Optimierung", description: "Botschaften und Targeting schärfen." },
    { step: 5, title: "Reporting", description: "Bewerbungen und Learnings." },
  ],
  relatedHubs: [
    {
      title: "Mitarbeitergewinnung im Handwerk",
      href: "/leistungen/mitarbeitergewinnung/handwerk",
      description: "Azubis, Gesellen und Meister für Handwerksbetriebe.",
    },
    {
      title: "Pflegekräfte gewinnen",
      href: "/leistungen/mitarbeitergewinnung/pflege",
      description: "Recruiting für Pflegedienste und Einrichtungen.",
    },
    {
      title: "MFA und Ärzte finden",
      href: "/leistungen/mitarbeitergewinnung/arztpraxen",
      description: "Recruiting für Arztpraxen.",
    },
    {
      title: "Social Media Agentur Duisburg",
      href: "/leistungen/social-media",
      description: "Instagram und TikTok – glaubwürdiges Arbeitgeber-Profil.",
    },
    {
      title: "Meta Ads Agentur Duisburg",
      href: "/leistungen/meta-ads",
      description: "Recruiting Ads auf Instagram und Facebook.",
    },
    {
      title: "Google Ads in Duisburg und Moers",
      href: "/leistungen/google-ads",
      description: "Suchanzeigen, wenn Bewerber aktiv nach Jobs suchen.",
    },
    {
      title: "Leadgewinnung",
      href: "/leistungen/leadgewinnung",
      description: "Anfragen gewinnen – gleiches System, anderes Ziel.",
    },
    {
      title: "Website erstellen lassen",
      href: "/leistungen/webseiten",
      description: "Karriere-/Stellen-Landingpages mit klaren Bewerbungswegen.",
    },
  ],
  references: [
    {
      title: "SecPro Bildungszentrum",
      slug: "secpro-bildungszentrum",
      excerpt: "Professioneller Social-Auftritt und Meta Ads – Basis auch für Arbeitgeberwirkung.",
    },
    {
      title: "Golfclub Raffelberg",
      slug: "golfclub-raffelberg",
      excerpt: "Klarer digitaler Auftritt und zielgerichtete Ads.",
    },
    {
      title: "DnM",
      slug: "dnm",
      excerpt: "Sichtbarkeit und Social Media als digitale Grundlage.",
    },
  ],
  faq: [
    {
      question: "Was ist Social Recruiting?",
      answer:
        "Mitarbeitergewinnung über Social Media und Ads – statt nur über klassische Jobbörsen. Typisch: Instagram, TikTok-Formate und Meta Recruiting Ads.",
    },
    {
      question: "Welche Kanäle eignen sich?",
      answer:
        "Häufig Meta Ads auf Instagram und Facebook; je nach Zielgruppe auch TikTok-Formate und Google. Wir wählen den Mix passend zur Stelle.",
    },
    {
      question: "Funktioniert Recruiting über Instagram und TikTok?",
      answer:
        "Ja – besonders bei jüngeren Fachkräften und visuellen Arbeitgeber-Botschaften. Ads bringen Reichweite, ein starkes Profil macht Bewerbungen wahrscheinlicher.",
    },
    {
      question: "Wie schnell kommen Bewerbungen?",
      answer:
        "Oft innerhalb weniger Tage erste Reaktionen. Qualität hängt stark von Botschaft, Region und Stelle ab.",
    },
    {
      question: "Brauchen wir ein starkes Profil?",
      answer:
        "Ja. Ein unprofessionelles Profil senkt die Bewerbungsquote – deshalb lohnt parallele [Social-Media-Betreuung](/leistungen/social-media).",
    },
    {
      question: "Für welche Branchen?",
      answer:
        "Für kleine und mittlere Unternehmen mit Fachkräftebedarf, branchenübergreifend. Eigene Seiten mit den Besonderheiten gibt es für [Handwerk](/leistungen/mitarbeitergewinnung/handwerk), [Pflege](/leistungen/mitarbeitergewinnung/pflege) und [Arztpraxen](/leistungen/mitarbeitergewinnung/arztpraxen).",
    },
    {
      question: "Könnt ihr Stellenanzeigen formulieren?",
      answer:
        "Ja. Wir schreiben klar, benefit-orientiert und an Bewerber adressiert – nicht nur an HR-Standards.",
    },
  ],
};
