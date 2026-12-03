import type { LandingPage } from "@/content/types";
import { wesConReference } from "@/content/client-references";

export const mitarbeitergewinnungArztpraxen: LandingPage = {
  slug: "arztpraxen",
  path: "/leistungen/mitarbeitergewinnung/arztpraxen",
  category: "mitarbeitergewinnung",
  meta: {
    title: "MFA finden: Recruiting für Arztpraxen",
    description:
      "MFA und Ärzte finden: Recruiting für Arztpraxen über Instagram, Facebook und Meta Ads – mit Einblicken ins Praxisteam und kurzem Bewerbungsweg. Kostenloses Strategiegespräch.",
    keywords: [
      "mfa finden",
      "medizinische fachangestellte finden",
      "mitarbeiter arztpraxis finden",
      "recruiting arztpraxis",
      "personal arztpraxis",
      "mitarbeitergewinnung arztpraxis",
    ],
  },
  hero: {
    headline: "MFA und Ärzte für Ihre Arztpraxis gewinnen",
    subheadline:
      "Wir zeigen, wie Ihr Praxisteam arbeitet, schalten Recruiting-Anzeigen auf Instagram und Facebook und sorgen für einen Bewerbungsweg, der neben Job und Familie funktioniert.",
  },
  conversion: {
    heroLayout: "form",
    openSections: true,
    heroPoints: [
      "Für Haus- und Facharztpraxen, Gemeinschaftspraxen und MVZ",
      "Eigene Ansprache für MFA, Ärztinnen und Ärzte und Azubis",
      "Inhalte ohne Patienten – Schweigepflicht mitgedacht",
    ],
    ctaLabel: "Kostenloses Strategiegespräch",
    formTitle: "Jetzt kostenloses Strategiegespräch sichern",
    formTopicPlaceholder: "z. B. Fachrichtung, gesuchte Stellen",
    offer: {
      title: "Kostenloses Strategiegespräch: Das bekommen Sie",
      intro:
        "Wir schauen uns Ihre offenen Stellen, Ihren Auftritt als Arbeitgeber und Ihren Bewerbungsweg an – und sagen Ihnen ehrlich, was sich lohnt.",
      items: [
        "Einschätzung Ihrer Stellenanzeigen und Ihres Profils",
        "Welche Stelle zuerst: MFA, Ärztin oder Arzt, Azubi",
        "Was Sie als Praxis zeigen können – und was nicht",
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
        "Arbeitgeber-Botschaft: Arbeitszeiten, Team, Aufgaben – was bei Ihnen stimmt",
        "Fotos und Kurzvideos vom Team, ohne Patientinnen und Patienten",
        "Recruiting-Anzeigen auf Instagram und Facebook",
        "Kurzer Bewerbungsweg per Formular oder WhatsApp",
        "Getrennte Anzeigen für MFA, ärztliche Stellen und Ausbildung",
        "Weiterleitung der Bewerbungen und Auswertung",
      ],
    },
    showProblemsInline: true,
    hideCityCluster: true,
    clusterLinks: {
      label: "Mitarbeitergewinnung auch für:",
      links: [
        { name: "Handwerk", href: "/leistungen/mitarbeitergewinnung/handwerk" },
        { name: "Pflege", href: "/leistungen/mitarbeitergewinnung/pflege" },
      ],
    },
  },
  intro: {
    title: "Wen Arztpraxen suchen – und was diese Gruppen überzeugt",
    paragraphs: [
      "Am häufigsten fehlen Medizinische Fachangestellte (MFA). Dazu kommen angestellte Ärztinnen und Ärzte, Weiterbildungsassistenz, Praxismanagement und Auszubildende zur MFA.",
      "MFA vergleichen Praxen sehr konkret: Arbeitszeiten, Vertretung, Stimmung im Team und Aufgaben über den Empfang hinaus. Ärztinnen und Ärzte achten eher auf Arbeitsmodell, Fachrichtung und Weiterbildung.",
      "Die Grundlagen zu Social Recruiting lesen Sie auf unserer Seite zur [Mitarbeitergewinnung](/leistungen/mitarbeitergewinnung).",
    ],
  },
  audience: {
    title: "Für welche Praxen sich das eignet",
    paragraphs: [
      "Für Praxen, die Praxispersonal oder ärztliche Verstärkung suchen und im Alltag keine Zeit für Recruiting haben.",
    ],
    points: [
      "Hausarztpraxen",
      "Facharztpraxen",
      "Gemeinschaftspraxen und MVZ",
      "Praxen mit Ausbildungsplätzen zur MFA",
    ],
  },
  extraSections: [
    {
      title: "Formate und Botschaften für Arztpraxen",
      paragraphs: [
        "Im Recruiting zeigen Sie das Team und die Abläufe – nicht die Behandlung. Das ist rechtlich sicherer und für Bewerber ohnehin interessanter.",
      ],
      points: [
        "Das Team stellt sich vor: Empfang, Labor, Praxismanagement",
        "Ein Blick hinter den Empfang: wie ein Praxistag organisiert ist",
        "Fakten in der Anzeige: Arbeitszeiten, Teilzeit, Fortbildung – nur was stimmt",
        "Eigene Anzeige für Ärztinnen und Ärzte mit Arbeitsmodell und Fachrichtung",
        "Azubis berichten aus der MFA-Ausbildung",
        "Bewerbung in wenigen Schritten, auch per WhatsApp",
      ],
    },
    {
      title: "Rechtliches und Plattformregeln",
      paragraphs: [
        "**Heilmittelwerbegesetz (HWG):** Das HWG regelt Werbung für Behandlungen, Verfahren und Arzneimittel, also Werbung gegenüber Patientinnen und Patienten. Eine reine Stellenanzeige fällt nach unserer Einschätzung nicht darunter. Sobald ein Beitrag aber Leistungen der Praxis anpreist, können HWG und ärztliches Berufsrecht greifen. Deshalb bleiben unsere Recruiting-Inhalte bei Team und Arbeitsplatz.",
        "**Schweigepflicht und Datenschutz:** keine Patientinnen und Patienten, keine Bildschirme, Akten oder Terminbücher im Bild. Mitarbeitende zeigen wir nur mit ihrer Einwilligung.",
        "**Meta:** Stellenanzeigen laufen in Deutschland in der Sonderkategorie „Beschäftigung“, mit eingeschränkter Zielgruppenauswahl. Formulare in Anzeigen dürfen keine Gesundheitsangaben abfragen – für eine Bewerbung braucht es die auch nicht.",
        "**AGG:** Stellenanzeigen diskriminierungsfrei formulieren, „(m/w/d)“ ergänzen.",
        "Unsere Einordnung dient der Orientierung und ersetzt keine Rechtsberatung. Bei berufsrechtlichen Fragen ist Ihre Ärztekammer die richtige Stelle.",
      ],
    },
  ],
  serviceArea: {
    title: "Betreut aus Duisburg",
    paragraphs: [
      "Wir betreuen Arztpraxen im Ruhrgebiet und am Niederrhein. Aufnahmen planen wir außerhalb der Sprechzeiten, damit der Praxisbetrieb ungestört bleibt.",
    ],
  },
  problem: {
    title: "Typische Ausgangslage in Arztpraxen",
    points: [
      "MFA-Stellen bleiben lange offen, der Empfang ist dauerhaft knapp besetzt",
      "Bewerbungen über Jobbörsen passen selten",
      "Patienten kennen die Praxis, als Arbeitgeber ist sie kaum sichtbar",
      "Im Praxisalltag fehlt die Zeit für Recruiting",
      "Unsicherheit, was man als Praxis online zeigen darf",
    ],
  },
  solution: {
    title: "Recruiting mit System für Arztpraxen",
    content:
      "Wir arbeiten heraus, was Ihre Praxis als Arbeitgeber ausmacht, zeigen Ihr Team mit echten Bildern, schalten Recruiting-Anzeigen und richten einen Bewerbungsweg ein, der Ihr Team kaum Zeit kostet.",
  },
  benefits: [
    { title: "Team im Mittelpunkt", description: "Echte Einblicke ins Praxisteam statt Stockfotos.", icon: "users" },
    { title: "Passende Ansprache", description: "MFA, ärztliche Stellen und Azubis getrennt angesprochen.", icon: "target" },
    { title: "Wenig Aufwand", description: "Texte und Anzeigen übernehmen wir, Sie geben frei.", icon: "check" },
    { title: "Nachvollziehbar", description: "Sie sehen, welche Anzeige Bewerbungen bringt.", icon: "chart" },
    { title: "Vorsichtig formuliert", description: "Schweigepflicht, HWG-Grenzen und Meta-Vorgaben mitgedacht.", icon: "shield" },
    { title: "Persönlich betreut", description: "Ein fester Ansprechpartner: Jascha Kestler.", icon: "social" },
  ],
  process: [
    { step: 1, title: "Strategiegespräch", description: "Offene Stellen, Praxisalltag und Ausgangslage klären – kostenlos." },
    { step: 2, title: "Arbeitgeber-Botschaft", description: "Was Ihre Praxis als Arbeitgeber ausmacht, in klare Texte gebracht." },
    { step: 3, title: "Fotos, Videos, Anzeigen", description: "Aufnahmen außerhalb der Sprechzeiten, Anzeigen in der Sonderkategorie Beschäftigung." },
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
      description: "Ein Praxisprofil, das Bewerber überzeugt.",
    },
    {
      title: "Website erstellen lassen",
      href: "/leistungen/webseiten",
      description: "Karriereseite mit kurzem Bewerbungsweg.",
    },
  ],
  faq: [
    {
      question: "Gilt das Heilmittelwerbegesetz auch für Stellenanzeigen?",
      answer:
        "Für reine Stellenanzeigen nach unserer Einschätzung nicht, denn das HWG betrifft Werbung für Behandlungen, Verfahren und Arzneimittel. Werden in einem Beitrag aber Leistungen der Praxis beworben, kann es greifen. Im Zweifel klären Sie das mit Ihrer Ärztekammer oder einer Anwältin bzw. einem Anwalt.",
    },
    {
      question: "Dürfen wir unsere Praxis in Videos zeigen?",
      answer:
        "Ja, Räume und Team – aber ohne Patientinnen und Patienten und ohne Bildschirme, Akten oder Terminbücher im Bild. Am einfachsten drehen wir außerhalb der Sprechzeiten.",
    },
    {
      question: "Wie erreichen wir MFA, die schon in einer anderen Praxis arbeiten?",
      answer:
        "Über Anzeigen im Feed auf Instagram und Facebook, die konkret sagen, was bei Ihnen anders ist, etwa Arbeitszeiten oder Aufgaben. Ein Bewerbungsweg in wenigen Schritten senkt die Hürde.",
    },
    {
      question: "Können wir so auch Ärztinnen und Ärzte gewinnen?",
      answer:
        "Ja, mit eigener Ansprache: Arbeitsmodell, Fachrichtung und Weiterbildung stehen im Vordergrund. Ob Social Recruiting dafür reicht oder weitere Wege nötig sind, klären wir im Strategiegespräch.",
    },
    {
      question: "Wie viel Zeit kostet das unser Praxisteam?",
      answer:
        "Wenig. Für Fotos und Videos reicht meist ein Termin außerhalb der Sprechzeiten. Texte und Anzeigen übernehmen wir, Sie geben frei.",
    },
    {
      question: "Wie läuft das kostenlose Strategiegespräch ab?",
      answer:
        "Sie sprechen direkt mit Jascha Kestler, persönlich oder per Video. Wir klären offene Stellen und Ausgangslage, Sie bekommen eine ehrliche Einschätzung – unverbindlich.",
    },
  ],
};
