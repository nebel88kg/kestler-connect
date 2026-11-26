import type { LandingPage } from "@/content/types";
import { wesConReference } from "@/content/client-references";

export const mitarbeitergewinnungHandwerk: LandingPage = {
  slug: "handwerk",
  path: "/leistungen/mitarbeitergewinnung/handwerk",
  category: "mitarbeitergewinnung",
  meta: {
    title: "Mitarbeitergewinnung im Handwerk",
    description:
      "Mitarbeitergewinnung im Handwerk: Azubis, Gesellen und Meister über Instagram, TikTok und Meta Ads erreichen – mit echten Einblicken und kurzem Bewerbungsweg. Kostenloses Strategiegespräch.",
    keywords: [
      "mitarbeitergewinnung handwerk",
      "mitarbeiter finden handwerk",
      "fachkräfte handwerk finden",
      "azubis finden handwerk",
      "social recruiting handwerk",
      "recruiting handwerksbetrieb",
    ],
  },
  hero: {
    headline:
      "Mitarbeitergewinnung im Handwerk: Azubis und Fachkräfte über Instagram, TikTok und Meta Ads erreichen",
    subheadline:
      "Für Handwerksbetriebe, die Gesellen, Meister und Auszubildende suchen: ein ehrlicher Auftritt als Arbeitgeber, Recruiting-Anzeigen und ein Bewerbungsweg, der auf dem Handy funktioniert.",
  },
  conversion: {
    heroLayout: "form",
    openSections: true,
    heroPoints: [
      "Echte Einblicke aus Werkstatt und Baustelle",
      "Getrennte Ansprache für Azubis, Gesellen und Meister",
      "Bewerbung per Kurzformular oder WhatsApp",
    ],
    ctaLabel: "Kostenloses Strategiegespräch",
    formTitle: "Jetzt kostenloses Strategiegespräch sichern",
    formTopicPlaceholder: "z. B. Gewerk und offene Stellen",
    offer: {
      title: "Kostenloses Strategiegespräch: Das bekommen Sie",
      intro:
        "Wir schauen uns Ihre offenen Stellen, Ihren Auftritt als Arbeitgeber und Ihren Bewerbungsweg an – und sagen Ihnen ehrlich, was sich lohnt.",
      items: [
        "Einschätzung Ihrer Stellenanzeigen und Ihres Profils",
        "Welche Gruppe zuerst: Azubis, Gesellen oder Meister",
        "Passende Kanäle für Ihr Gewerk",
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
        "Arbeitgeber-Botschaft: Was spricht konkret für Ihren Betrieb?",
        "Kurzvideos und Fotos aus Werkstatt und Baustelle",
        "Recruiting-Anzeigen auf Instagram und Facebook",
        "Stellenanzeigen in der Sprache von Handwerkern",
        "Bewerbungsweg per Kurzformular oder WhatsApp",
        "Weiterleitung der Bewerbungen und Auswertung",
      ],
    },
    showProblemsInline: true,
    hideCityCluster: true,
    clusterLinks: {
      label: "Mitarbeitergewinnung auch für:",
      links: [
        { name: "Pflege", href: "/leistungen/mitarbeitergewinnung/pflege" },
        { name: "Arztpraxen", href: "/leistungen/mitarbeitergewinnung/arztpraxen" },
      ],
    },
  },
  intro: {
    title: "Wen Handwerksbetriebe suchen – und wo diese Menschen sind",
    paragraphs: [
      "Meist geht es um drei Gruppen: Auszubildende, Gesellen und Meister oder Bauleiter. Dazu kommen Quereinsteiger, etwa aus Industrie oder Lager. Jede Gruppe braucht eine eigene Ansprache.",
      "Gute Gesellen haben in der Regel einen Job und schauen nicht in Jobbörsen. Eine Anzeige beim Scrollen auf Instagram oder Facebook sehen sie trotzdem – wenn sie zeigt, wie es bei Ihnen wirklich aussieht. Bei Azubis entscheiden die Eltern oft mit.",
      "Die Grundlagen zu Social Recruiting lesen Sie auf unserer Seite zur [Mitarbeitergewinnung](/leistungen/mitarbeitergewinnung).",
    ],
  },
  audience: {
    title: "Für welche Betriebe sich das eignet",
    paragraphs: [
      "Für Handwerksbetriebe mit offenen Stellen oder Ausbildungsplätzen – vom Bau- und Ausbaugewerbe über Elektro und Sanitär, Heizung, Klima bis zum Maler- oder Tischlerbetrieb.",
    ],
    points: [
      "Betriebe mit mehreren offenen Stellen",
      "Betriebe, die jedes Jahr Azubis suchen",
      "Inhaber ohne Zeit für Social Media",
      "Betriebe, die als Arbeitgeber sichtbarer werden wollen",
    ],
  },
  extraSections: [
    {
      title: "Formate, die im Handwerk funktionieren",
      paragraphs: [
        "Entscheidend ist echtes Material aus Ihrem Betrieb. Stockfotos von lächelnden Handwerkern erkennt jeder sofort.",
      ],
      points: [
        "„Ein Tag bei uns“: kurzes Video von Baustelle, Werkstatt oder Fahrzeug",
        "Gesellen und Azubis erzählen selbst, warum sie bei Ihnen arbeiten",
        "Vorher-nachher aus echten Projekten",
        "Klare Fakten in der Anzeige: Arbeitszeiten, Fahrzeug, Werkzeug, Weiterbildung – nur was stimmt",
        "Bewerbung ohne Anschreiben, per Kurzformular oder WhatsApp",
        "Für Azubis: Inhalte, die auch Eltern überzeugen",
      ],
    },
    {
      title: "Rechtliches und Plattformregeln",
      paragraphs: [
        "**Meta:** Stellenanzeigen, die in Deutschland laufen, gehören in die Sonderkategorie „Beschäftigung“. Alter und Geschlecht lassen sich dort nicht eingrenzen, Orte nur mit Mindestradius, und es gibt weniger Zielgruppen-Optionen. Die Anzeige selbst muss also klar sagen, wen Sie suchen.",
        "**Azubis:** Anzeigen in dieser Kategorie richten sich an Erwachsene. Schülerinnen und Schüler erreichen Sie eher über Ihr Profil, Ihre Website und die Eltern – nicht über gezielte Ausspielung.",
        "**AGG:** Stellenanzeigen müssen diskriminierungsfrei sein. „(m/w/d)“ gehört dazu, Formulierungen wie „junges Team“ sind riskant.",
        "**Bilder und Daten:** Mitarbeitende nur mit Einwilligung zeigen, bei Minderjährigen auch mit Einwilligung der Eltern. Fotos auf Kundenbaustellen nur mit Okay des Kunden. Bewerberdaten aus Formularen behandeln wir datenschutzkonform.",
        "Unsere Einordnung dient der Orientierung und ersetzt keine Rechtsberatung.",
      ],
    },
  ],
  serviceArea: {
    title: "Betreut aus Duisburg",
    paragraphs: [
      "Wir betreuen Handwerksbetriebe im Ruhrgebiet und am Niederrhein. Drehtermine finden bei Ihnen im Betrieb statt, Abstimmungen gern vor Ort oder per Video.",
    ],
  },
  problem: {
    title: "Typische Ausgangslage im Handwerk",
    points: [
      "Stellenanzeigen in Jobbörsen bringen kaum passende Bewerbungen",
      "Gute Gesellen sind in Arbeit und suchen nicht aktiv",
      "Ausbildungsplätze bleiben offen, weil Schüler und Eltern den Betrieb nicht kennen",
      "Bewerbung nur per E-Mail mit Lebenslauf – das schreibt nach Feierabend kaum jemand",
      "Vom Arbeitsalltag im Betrieb ist online wenig zu sehen",
    ],
  },
  solution: {
    title: "Recruiting mit System für Handwerksbetriebe",
    content:
      "Wir sammeln, was Ihren Betrieb als Arbeitgeber ausmacht, drehen kurze Videos vor Ort, schalten Recruiting-Anzeigen auf Instagram und Facebook und richten einen Bewerbungsweg ohne Hürden ein.",
  },
  benefits: [
    { title: "Echte Einblicke", description: "Material aus Ihrem Betrieb statt Stockfotos.", icon: "social" },
    { title: "Passende Ansprache", description: "Azubis, Gesellen und Meister getrennt angesprochen.", icon: "target" },
    { title: "Bewerbung ohne Hürde", description: "Kurzformular oder WhatsApp statt Anschreiben.", icon: "check" },
    { title: "Nachvollziehbar", description: "Sie sehen, welche Anzeige Bewerbungen bringt.", icon: "chart" },
    { title: "Regeln im Blick", description: "Meta-Sonderkategorie und AGG von Anfang an mitgedacht.", icon: "shield" },
    { title: "Persönlich betreut", description: "Ein fester Ansprechpartner: Jascha Kestler.", icon: "users" },
  ],
  process: [
    { step: 1, title: "Strategiegespräch", description: "Offene Stellen, Zielgruppe und Ausgangslage klären – kostenlos." },
    { step: 2, title: "Arbeitgeber-Botschaft", description: "Was spricht für Ihren Betrieb? Fakten sammeln, Texte schreiben." },
    { step: 3, title: "Dreh und Anzeigen", description: "Kurzvideos im Betrieb, Anzeigen in der Sonderkategorie Beschäftigung." },
    { step: 4, title: "Bewerbungen und Auswertung", description: "Bewerbungen schnell weiterleiten, Anzeigen nachschärfen." },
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
      description: "Ein Profil, das Bewerber überzeugt.",
    },
    {
      title: "Website erstellen lassen",
      href: "/leistungen/webseiten",
      description: "Karriereseite mit kurzem Bewerbungsweg.",
    },
  ],
  faq: [
    {
      question: "Wie finden wir Gesellen, die gar nicht aktiv suchen?",
      answer:
        "Über Anzeigen auf Instagram und Facebook, die im Feed erscheinen. Wichtig sind echte Einblicke in Ihren Betrieb und klare Fakten statt Floskeln. Dazu ein Bewerbungsweg, der in wenigen Schritten auf dem Handy klappt.",
    },
    {
      question: "Können wir Schülerinnen und Schüler gezielt per Meta Ads ansprechen?",
      answer:
        "Nur eingeschränkt. Stellenanzeigen laufen bei Meta in der Sonderkategorie „Beschäftigung“ und richten sich an Erwachsene. Sinnvoll sind Inhalte für Eltern, ein gepflegtes Profil und als Ergänzung die Lehrstellenbörse Ihrer Handwerkskammer.",
    },
    {
      question: "Wann sollten wir mit der Azubi-Suche starten?",
      answer:
        "Mit Vorlauf. Viele Ausbildungen beginnen im Spätsommer, Schüler und Eltern informieren sich oft schon im Schuljahr davor. Den passenden Zeitpunkt für Ihren Betrieb stimmen wir gemeinsam ab.",
    },
    {
      question: "Brauchen wir professionelle Videos?",
      answer:
        "Nein. Echtes Material wirkt im Recruiting oft besser als Hochglanz. Wir drehen bei Ihnen vor Ort und zeigen Ihrem Team auf Wunsch, wie es selbst gute Clips aufnimmt.",
    },
    {
      question: "Müssen Bewerber einen Lebenslauf schicken?",
      answer:
        "Für den ersten Kontakt nicht. Ein Kurzformular mit wenigen Fragen oder eine WhatsApp-Nachricht senkt die Hürde. Unterlagen können später folgen.",
    },
    {
      question: "Wie läuft das kostenlose Strategiegespräch ab?",
      answer:
        "Sie sprechen direkt mit Jascha Kestler, persönlich oder per Video. Wir klären offene Stellen und Ausgangslage, Sie bekommen eine ehrliche Einschätzung – unverbindlich.",
    },
  ],
};
