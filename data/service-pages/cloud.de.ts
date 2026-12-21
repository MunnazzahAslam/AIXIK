import type { PageDoc } from "./types";

/** Faisal's German copy for Cloud-Infrastruktur, word for word. */
export const cloudDe: PageDoc = {
  title: "Cloud-Infrastruktur für Unternehmen | AIXIK",
  meta: "AIXIK plant Cloud-Infrastruktur für Unternehmen: Hosting, Cloud-Migration, Datenbanken, Monitoring und getestete Backups. Jetzt Projekt besprechen.",
  h1: "Cloud-Infrastruktur für Unternehmen",
  hero: {
    subtitle: "Eine Cloud-Umgebung, die zu Ihrer Software und Ihrem IT-Team passt.",
    paras: [
      "Wenn Deployments von einzelnen Personen abhängen, Warnmeldungen ins Leere laufen oder niemand weiß, ob sich ein Backup wiederherstellen lässt, wird der Betrieb unnötig aufwendig. AIXIK plant und implementiert Cloud-Infrastruktur für Unternehmen in Deutschland. Wir verbinden Hosting, Deployment, Datenbanken und Monitoring so, dass Ihr Team die Umgebung zuverlässig betreiben und weiterentwickeln kann.",
      "Ob Sie eine neue Webanwendung starten, bestehende Systeme migrieren oder eine gewachsene Cloud-Umgebung ordnen möchten: Wir klären zuerst, was Ihre Anwendung braucht, welche Systeme weiterlaufen müssen und wer den Betrieb nach der Einführung übernimmt.",
    ],
    primary: { label: "Projekt unverbindlich besprechen", to: "contact" },
  },
  sections: [
    {
      layout: "prose",
      h2: "Wann sich eine Überarbeitung Ihrer Cloud-Infrastruktur lohnt",
      paras: [
        "Eine neue Plattform allein behebt keine unklaren Zuständigkeiten. Oft liegt das Problem in manuellen Releases, uneinheitlichen Einstellungen oder fehlenden Informationen im Störungsfall. Wir prüfen, welche Änderungen im Alltag einen Unterschied machen und was sinnvoll bestehen bleiben kann.",
        "So kann ein Softwareteam eine neue Version erst in einer Testumgebung prüfen und anschließend nach einem dokumentierten Ablauf veröffentlichen. Ein IT-Team mit gewachsenen Zugriffsrechten kann klar festlegen, wer Änderungen vornehmen darf und wie diese nachvollzogen werden. Und wer Daten sichern muss, legt gemeinsam mit uns fest, welche Daten im Ernstfall zuerst wieder verfügbar sein müssen.",
      ],
    },
    {
      id: "leistungen",
      layout: "offers",
      h2: "Unsere Cloud-Dienstleistungen",
      groups: [
        {
          h3: "Hosting und Deployment",
          icon: "server",
          paras: ["Wir richten geeignete Laufzeitumgebungen für Ihre Anwendungen ein und planen getrennte Entwicklungs-, Test- und Produktionsumgebungen, wenn das Projekt sie braucht. Automatisierte Deployment-Abläufe können wiederkehrende Schritte vereinheitlichen. Wir dokumentieren, wie eine Version bereitgestellt und bei Bedarf zurückgenommen wird."],
        },
        {
          h3: "Datenbankmanagement und getestete Backups",
          icon: "database",
          paras: ["Wir berücksichtigen Datenbankzugriffe, Sicherungsintervalle und Aufbewahrungszeiten entsprechend dem vereinbarten Bedarf. Bei einem Wiederherstellungstest prüfen wir, ob sich die gesicherten Daten tatsächlich zurückspielen lassen. Das Ergebnis zeigt, welche Schritte funktionieren und wo der Wiederanlauf noch verbessert werden muss."],
        },
        {
          h3: "Cloud-Migration für Anwendungen und Daten",
          icon: "cloud-upload",
          paras: ["Wir begleiten den Umzug aus einer bestehenden Hosting- oder Serverumgebung sowie den Wechsel zwischen Cloud-Anbietern. Dabei priorisieren wir Anwendungen nach ihren Abhängigkeiten und planen den Wechsel in Etappen. Vor der Umschaltung stimmen wir Tests, Wartungsfenster und einen Rückfallweg mit Ihnen ab."],
        },
        {
          h3: "Cloud-Monitoring und Sicherheit",
          icon: "shield-check",
          paras: ["Wir legen mit Ihrem Team fest, welche Dienste überwacht werden, welche Warnmeldungen eine Reaktion auslösen und wer sie erhält. Rollen und Berechtigungen, Protokollierung sowie Verschlüsselung gehören je nach Anforderung in das Sicherheitskonzept. Wenn Daten in der EU bleiben sollen, prüfen wir dafür die vorgesehenen Dienste und Regionen gemeinsam mit Ihnen."],
        },
      ],
    },
    {
      layout: "prose",
      visual: "tools",
      h2: "Cloud-Beratung: Welche Plattform passt zu Ihrem Unternehmen?",
      paras: ["Die Auswahl beginnt mit Ihrer Anwendung, nicht mit einem bestimmten Anbieter. Wir vergleichen geeignete Optionen anhand vorhandener Verträge, technischer Anforderungen, Datenstandorte, laufender Kosten und des Aufwands für Ihr Team. So lässt sich entscheiden, ob Sie bestehende Systeme weiter nutzen, bestimmte Dienste in die Cloud verlagern oder eine neue Umgebung aufbauen."],
    },
    {
      layout: "steps",
      h2: "Cloud-Migration in vier Schritten",
      groups: [
        { h3: "Schritt 1: Bestand und Abhängigkeiten erfassen", paras: ["Wir prüfen Anwendungen, Datenbanken, Schnittstellen und Zugriffe. Gemeinsam legen wir fest, welche Systeme zuerst umziehen können, welche verfügbar bleiben müssen und woran Ihr Team eine erfolgreiche Migration erkennt."] },
        { h3: "Schritt 2: Zielumgebung und Rückfallweg planen", paras: ["Wir stimmen Architektur, Berechtigungen, Migrationsreihenfolge und Wartungsfenster ab. Der Rückfallplan hält fest, wann die Umschaltung gestoppt wird und wie Ihr Team zur bisherigen Umgebung zurückkehrt."] },
        { h3: "Schritt 3: Anwendungen und Daten schrittweise umziehen", paras: ["Wir richten die Zielumgebung ein, erproben den Ablauf und führen die vereinbarten Schritte aus. Nach jeder Etappe prüfen wir die relevanten Funktionen, Schnittstellen und Daten, bevor das nächste System folgt."] },
        { h3: "Schritt 4: Abnehmen, dokumentieren und übergeben", paras: ["Wir prüfen die vereinbarten Abnahmekriterien und dokumentieren Konfiguration, Zuständigkeiten und Wiederherstellungswege. Mit Ihrem Team klären wir, welche Aufgaben intern bleiben und welche Unterstützung nach dem Go-live gewünscht ist."] },
      ],
    },
    {
      layout: "prose",
      visual: "log",
      h2: "Infrastructure as Code: Konfiguration, die Ihr Team übernehmen kann",
      paras: ["Soweit es zum Projekt passt, beschreiben wir Infrastrukturkonfigurationen als Code in einem Repository Ihres Unternehmens. Änderungen lassen sich dadurch prüfen und nachvollziehen. Die Dokumentation erklärt außerdem, wie sich die Umgebung betreiben und anpassen lässt. So bleibt das Wissen nicht bei einer einzelnen Person oder einem externen Anbieter."],
    },
    {
      layout: "prose",
      h2: "Cloud-Betrieb: selbst übernehmen oder Unterstützung nutzen",
      paras: ["Sie können die Umgebung nach der Übergabe selbst betreiben, die Aufgaben mit uns aufteilen oder AIXIK mit vereinbarten Betriebsaufgaben beauftragen. Wir halten fest, wer beispielsweise Monitoring, Updates, Backups und Störungen übernimmt. Reaktionszeiten und Leistungsumfang werden projektbezogen vereinbart."],
    },
    {
      layout: "prose",
      h2: "Warum AIXIK?",
      paras: ["Sie sprechen direkt mit den Entwicklern, die Ihre Umgebung planen und umsetzen. Wenn Infrastruktur und Anwendung gemeinsam angepasst werden müssen, lassen sich Änderungen an Schnittstellen, Deployment und Datenflüssen zusammen planen. Dazu passen unsere Leistungen für individuelle Softwareentwicklung und Datenanalyse."],
    },
  ],
  faq: {
    h2: "Häufig gestellte Fragen zur Cloud-Infrastruktur",
    items: [
      { q: "Was gehört zu einer Cloud-Infrastruktur?", a: ["Je nach Anwendung gehören dazu Server oder Container, Datenbanken, Netzwerk, Berechtigungen, Deployment, Backups und Monitoring. Der Umfang richtet sich nach den Anforderungen Ihres Betriebs."] },
      { q: "Mit welchen Cloud-Anbietern arbeitet AIXIK?", a: ["Wir beraten anbieterneutral und berücksichtigen vorhandene Verträge, technische Anforderungen und die Arbeitsweise Ihres Teams. Welche Plattform geeignet ist, klären wir mit Ihnen im Projekt."] },
      { q: "Können unsere Daten in der EU gespeichert werden?", a: ["Eine EU-Region kann je nach Anbieter und Dienst gewählt werden. Wir betrachten nicht nur den Speicherort, sondern auch Backups, Protokolle und relevante Datenflüsse. Die passende Konfiguration und die vertraglichen Anforderungen stimmen wir mit Ihnen ab."] },
      { q: "Muss unsere Anwendung während der Cloud-Migration offline sein?", a: ["Das hängt von der Anwendung und ihren Abhängigkeiten ab. Wir planen die Umschaltung und vereinbaren nötige Wartungsfenster vorab. Ein Testlauf und ein Rückfallplan helfen, das Risiko zu begrenzen."] },
      { q: "Wie lange dauert eine Cloud-Migration und was kostet sie?", a: ["Entscheidend sind unter anderem die Zahl der Systeme, das Datenvolumen, notwendige Anpassungen und die Tests. Nach der Bestandsaufnahme können wir den Umfang abschätzen. Projektaufwand und laufende Cloud-Kosten betrachten wir getrennt."] },
      { q: "Wie prüfen Sie, ob sich Backups wiederherstellen lassen?", a: ["Wir stellen vereinbarte Daten oder Systeme testweise wieder her. Wir dokumentieren, ob der Test erfolgreich war, wie lange er gedauert hat und welche Schritte vor einem produktiven Wiederanlauf nötig wären."] },
      { q: "Können wir die Cloud-Infrastruktur später selbst übernehmen?", a: ["Ja. Wir vereinbaren die Übergabe im Projekt und dokumentieren Konfiguration und Betriebsabläufe. Wenn Infrastructure as Code eingesetzt wird, kann Ihr IT-Team die Konfiguration im eigenen Repository nachvollziehen und weiterentwickeln."] },
      { q: "Wer übernimmt Monitoring und Störungen nach dem Go-live?", a: ["Das bestimmen wir mit Ihnen vor der Übergabe. Ihr Team kann den Betrieb selbst übernehmen, Aufgaben mit AIXIK teilen oder vereinbarte Betriebsleistungen beauftragen. Eskalationswege und Reaktionszeiten klären wir gesondert."] },
      { q: "Wie starten wir ein Cloud-Projekt mit AIXIK?", a: ["Schildern Sie uns, welche Anwendungen Sie betreiben, was sich ändern soll und was heute Schwierigkeiten macht. Im Erstgespräch klären wir, welche Informationen für eine Bestandsaufnahme nötig sind und welcher nächste Schritt sinnvoll ist."] },
    ],
  },
  closing: {
    h2: "Lassen Sie uns Ihre Cloud-Infrastruktur gemeinsam planen",
    paras: ["Sie möchten eine Anwendung in die Cloud umziehen, Deployments vereinfachen oder den laufenden Betrieb besser organisieren? Beschreiben Sie uns kurz Ihre Ausgangslage. Wir besprechen mit Ihnen, welche Systeme zu prüfen sind und womit sich beginnen lässt."],
    primary: { label: "Projekt unverbindlich besprechen", to: "contact" },
  },
};
