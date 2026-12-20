import type { PageDoc } from "./types";

/** Faisal's German copy for Datenanalyse, word for word. */
export const dataDe: PageDoc = {
  title: "Datenanalyse für Unternehmen | AIXIK",
  meta: "Datenanalyse für Unternehmen: Datenquellen verbinden, Qualität sichern, Dashboards erstellen und Prognosen entwickeln. Jetzt Projekt mit AIXIK besprechen.",
  h1: "Datenanalyse für Unternehmen",
  hero: {
    subtitle: "Aus verstreuten Daten werden klare Antworten für bessere Entscheidungen.",
    paras: [
      "Ihre Geschäftsdaten liegen in CRM-, ERP- und weiteren Anwendungen, doch wichtige Fragen bleiben offen? AIXIK verbindet Datenquellen, prüft deren Qualität und entwickelt individuelle Analysen, Dashboards und Berichte. Damit Fachbereiche und Entscheider mit nachvollziehbaren Zahlen arbeiten können.",
      "Unser Ansatz beginnt bei Ihren Fragen – nicht bei einem bestimmten Tool. Wir helfen, Daten sinnvoll aufzubereiten, zuverlässige Kennzahlen zu definieren und Ergebnisse so bereitzustellen, dass Ihr Team sie nutzen kann.",
    ],
    primary: { label: "Datenanalyse-Projekt besprechen", to: "contact" },
    secondary: { label: "Leistungen ansehen", to: "offers" },
  },
  sections: [
    {
      layout: "compare",
      h2: "Wenn Daten vorhanden sind, aber Antworten fehlen",
      paras: [
        "Mehrere Systeme können unterschiedliche Zahlen für dieselbe Kennzahl ausweisen. Manuelle Exporte kosten Zeit, Definitionen werden uneinheitlich verwendet, und Berichte lassen sich nur mit Unterstützung einzelner Mitarbeitender erstellen.",
        "Professionelle Datenanalyse für Unternehmen schafft eine belastbare Grundlage: relevante Quellen werden verbunden, Lücken und Dubletten geprüft, Kennzahlen gemeinsam definiert und Ergebnisse verständlich dargestellt.",
      ],
      groups: [
        {
          h3: "Was Sie durch strukturierte Datenanalyse gewinnen",
          icon: "sparkles",
          paras: ["Verlässliche Kennzahlen statt widersprüchlicher Tabellen; nachvollziehbare Entwicklungen statt isolierter Momentaufnahmen; Dashboards für Management und Fachbereiche; wiederholbare Berichte sowie eine Datenbasis, die spätere Analysen unterstützt."],
        },
      ],
    },
    {
      id: "leistungen",
      layout: "offers",
      h2: "Unsere Leistungen für Datenanalyse und Business Intelligence",
      groups: [
        {
          h3: "Datenintegration und Dateninfrastruktur",
          icon: "merge",
          paras: ["Wir richten Datenpipelines ein, die Informationen aus vereinbarten Quellen regelmäßig zusammenführen. Beim Import werden Formate vereinheitlicht und Daten auf fehlende Werte, doppelte Einträge oder Konflikte geprüft. Welche Infrastruktur benötigt wird, hängt von Anzahl, Umfang und Aktualisierungsbedarf der Quellen ab."],
        },
        {
          h3: "Business Intelligence und Reporting",
          icon: "chart-column",
          paras: ["Individuelle Business-Intelligence-Lösungen übersetzen geschäftliche Fragestellungen in verständliche Dashboards und Berichte. Wir definieren mit Ihrem Team, welche KPIs relevant sind, wie sie berechnet werden und welche Ansichten unterschiedliche Nutzer benötigen. Berichte lassen sich so aufbauen, dass Fachbereiche sie selbst prüfen und filtern können."],
        },
        {
          h3: "Daten-Governance und Zugriffskontrolle",
          icon: "key-round",
          paras: ["Verlässliche Analysen benötigen klare Regeln. Wir berücksichtigen, wer auf Daten zugreifen darf, wie lange sie aufbewahrt werden und woher Kennzahlen stammen. Die vereinbarten Regeln werden technisch umgesetzt und dokumentiert, damit Ergebnisse später überprüfbar bleiben."],
        },
        {
          h3: "Predictive Analytics und Prognosen",
          icon: "trending-up",
          paras: ["Auf Grundlage historischer Daten können Prognosen etwa für Nachfrage, Auslastung oder Kundenentwicklung entwickelt werden. Wir bewerten die Datenlage und erläutern Grenzen und Unsicherheiten der Modelle. Eine Prognose ist eine Entscheidungshilfe – keine Garantie für ein zukünftiges Ergebnis."],
        },
      ],
    },
    {
      layout: "steps",
      h2: "Von der Rohzahl zur Entscheidung: So entsteht ein Analyseprojekt",
      groups: [
        { h3: "Geschäftsfrage und KPI klären", icon: "target", paras: ["Welche Entscheidung soll verbessert werden? Wir definieren Nutzer, Kennzahlen und die fachlichen Begriffe hinter jeder Kennzahl."] },
        { h3: "Datenquellen und Qualität prüfen", icon: "search-check", paras: ["Wir identifizieren relevante Systeme, bereinigen problematische Datensätze und klären, welche Einschränkungen die vorhandenen Informationen haben."] },
        { h3: "Datenfluss und Analyse aufbauen", icon: "merge", paras: ["Wir verbinden Quellen, entwickeln nachvollziehbare Berechnungen und prüfen, ob Ergebnisse mit den fachlichen Erwartungen übereinstimmen."] },
        { h3: "Dashboards mit Nutzern testen", icon: "layout-dashboard", paras: ["Berichte und Visualisierungen werden mit den Mitarbeitenden erprobt, die später damit arbeiten. Hinweise zu Darstellung, Filtern und Verständlichkeit fließen ein."] },
        { h3: "Dokumentieren und weiterentwickeln", icon: "file-pen-line", paras: ["Datenquellen, KPI-Definitionen und Zugriffsregeln werden dokumentiert. Neue Berichte und Kennzahlen können darauf aufbauen."] },
      ],
    },
    {
      layout: "cards",
      h2: "Praxisnahe Anwendungsfälle für Ihre Geschäftsdaten",
      groups: [
        { h3: "Management- und KPI-Dashboards", icon: "gauge", paras: ["Vergleichen Sie beispielsweise Umsatzentwicklungen, operative Kennzahlen oder die Bearbeitung offener Vorgänge in einer einheitlichen Ansicht. Filter und Definitionen sorgen dafür, dass unterschiedliche Teams dieselben Begriffe verwenden."] },
        { h3: "Wiederkehrendes Business Reporting", icon: "refresh-cw", paras: ["Anstatt Daten für jeden Bericht neu zu exportieren, können vereinbarte Kennzahlen aus abgestimmten Quellen regelmäßig aufbereitet werden. Das reduziert manuelle Übergaben und erleichtert Vergleiche über Zeiträume."] },
        { h3: "Prognosen für Planung und Kapazitäten", icon: "chart-line", paras: ["Historische Entwicklungen können Hinweise auf künftige Nachfrage oder Auslastung liefern. Vor dem produktiven Einsatz wird geprüft, wie zuverlässig der Ansatz im jeweiligen Kontext ist."] },
      ],
    },
    {
      layout: "prose",
      visual: "tools",
      h2: "Warum AIXIK als Datenanalyse-Dienstleister?",
      paras: [
        "Wir kombinieren Datenanalyse mit Softwareentwicklung. Dadurch betrachten wir neben dem Dashboard auch die Anwendungen, Datenflüsse und technischen Abhängigkeiten, aus denen Ihre Zahlen entstehen.",
        "Sie arbeiten direkt mit den beteiligten Entwicklern. Wir empfehlen nicht automatisch eine umfangreiche Datenplattform: Wenn eine einfache Integration die Geschäftsfrage beantwortet, ist sie häufig die sinnvollere Lösung. Bestehende Reporting-Werkzeuge können einbezogen werden.",
      ],
    },
    {
      layout: "prose",
      visual: "log",
      h2: "Datenschutz und nachvollziehbare Datenverarbeitung",
      paras: ["Wenn Analysen personenbezogene Daten betreffen, orientieren wir uns an Datenminimierung, klaren Berechtigungen sowie – soweit sachgerecht – aggregierten oder pseudonymisierten Ansichten. Welche konkreten Maßnahmen erforderlich sind, hängt vom Datentyp und der geplanten Nutzung ab."],
    },
  ],
  faq: {
    h2: "Häufig gestellte Fragen zur Datenanalyse",
    items: [
      { q: "Was versteht man unter Datenanalyse für Unternehmen?", a: ["Unternehmen untersuchen Daten aus ihren Systemen, um Entwicklungen zu erkennen, Kennzahlen zu prüfen und Entscheidungen besser zu begründen. Dazu gehören Datenaufbereitung, Auswertung und verständliches Reporting."] },
      { q: "Was ist der Unterschied zwischen Datenanalyse und Business Intelligence?", a: ["Datenanalyse beantwortet konkrete Fragen mithilfe von Daten. Business Intelligence stellt Daten, Kennzahlen und Berichte so bereit, dass diese Informationen regelmäßig für die Unternehmenssteuerung genutzt werden können."] },
      { q: "Können bestehende CRM- und ERP-Systeme angebunden werden?", a: ["Wenn geeignete Schnittstellen oder Exportmöglichkeiten vorhanden sind, können Daten aus bestehenden Anwendungen eingebunden werden. Wir prüfen Datenqualität, Berechtigungen und Aktualisierungsmöglichkeiten."] },
      { q: "Brauchen wir für Datenanalyse ein Data Warehouse?", a: ["Nicht immer. Bei wenigen Datenquellen genügt häufig eine einfachere Architektur. Die technische Lösung richtet sich nach Umfang, Abfragen, Zugriffsbedarf und Wachstumsplänen."] },
      { q: "Können wir unsere vorhandenen Reporting-Tools nutzen?", a: ["Ja, sofern sie den Anforderungen entsprechen. Wir können Datenflüsse und Berichte auf bestehende Werkzeuge abstimmen oder gemeinsam Alternativen bewerten."] },
      { q: "Wie zuverlässig sind Predictive-Analytics-Prognosen?", a: ["Das hängt insbesondere von Datenqualität, Zeitverlauf und Stabilität der Einflussfaktoren ab. Wir erläutern die Aussagekraft und Grenzen des jeweiligen Modells."] },
      { q: "Wie wird die Qualität von Daten geprüft?", a: ["Wir betrachten fehlende Werte, Duplikate, widersprüchliche Definitionen und unplausible Entwicklungen. Die Prüfregeln richten sich nach dem Anwendungsfall."] },
      { q: "Wie schützt AIXIK vertrauliche Unternehmensdaten?", a: ["Wir berücksichtigen definierte Zugriffsrechte, Datenherkunft und Aufbewahrungsregeln. Für personenbezogene Daten werden projektspezifische Datenschutzanforderungen geprüft."] },
      { q: "Wie starten wir ein Datenanalyse-Projekt?", a: ["Teilen Sie uns Ihre wichtigste Geschäftsfrage und die vorhandenen Systeme mit. Wir besprechen die Datenlage und welche ersten Analysen sinnvoll umsetzbar sind."] },
    ],
  },
  closing: {
    h2: "Machen Sie Ihre Daten zur Entscheidungsgrundlage",
    paras: ["Sie möchten Datenquellen zusammenführen, Berichte verständlicher machen oder Prognosen für Ihre Planung entwickeln? Sprechen Sie mit AIXIK über den nächsten sinnvollen Schritt für Ihr Datenanalyse-Projekt."],
    primary: { label: "Projekt unverbindlich besprechen", to: "contact" },
    secondary: { label: "Kontakt aufnehmen", to: "email" },
  },
};
