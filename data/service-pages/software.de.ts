import type { PageDoc } from "./types";

/** Faisal's German copy for Individuelle Softwareentwicklung, word for word. */
export const softwareDe: PageDoc = {
  title: "Individuelle Softwareentwicklung für Unternehmen | AIXIK",
  meta: "Individuelle Softwareentwicklung für Unternehmen: Web-Apps, CRM- und ERP-Systeme nach Maß. Direkt mit Entwicklern arbeiten. Jetzt Projekt anfragen!",
  h1: "Individuelle Software\u00ADentwicklung für Unternehmen",
  hero: {
    subtitle: "Software, die zu Ihrem Unternehmen passt.",
    paras: [
      "Sie möchten eine Software entwickeln lassen, die Ihre Geschäftsprozesse vereinfacht und sich sinnvoll in Ihre bestehende IT-Landschaft einfügt?",
      "AIXIK entwickelt individuelle Softwarelösungen für Unternehmen in Deutschland – von maßgeschneiderten Webanwendungen und CRM-/ERP-Systemen bis zu mobilen Apps und komplexen Schnittstellen.",
      "Wir verbinden technische Expertise mit einem klaren Verständnis Ihrer Anforderungen. So entstehen digitale Lösungen, die Ihren Arbeitsalltag unterstützen.",
    ],
    benefits: [
      { term: "Maßgeschneiderte Lösungen", text: "Funktionen, die sich an Ihren Anforderungen orientieren." },
      { term: "Direkter Entwicklerkontakt", text: "Kurze Kommunikationswege und transparente Zusammenarbeit." },
      { term: "Bestehende Systeme integrieren", text: "Anwendungen und Daten miteinander verbinden." },
      { term: "Langfristig weiterentwickeln", text: "Wartbare Softwarearchitektur mit Raum für neue Anforderungen." },
    ],
    primary: { label: "Projekt unverbindlich besprechen", to: "contact" },
    secondary: { label: "Unsere Projekte ansehen", to: "cases" },
  },
  sections: [
    {
      layout: "compare",
      h2: "Wenn Standardsoftware nicht mehr ausreicht",
      paras: [
        "Viele Unternehmen nutzen unterschiedliche Anwendungen, um ihre täglichen Geschäftsprozesse zu organisieren. Wenn Systeme nicht miteinander kommunizieren, Informationen mehrfach erfasst werden müssen oder wichtige Funktionen fehlen, entstehen unnötige Arbeitsschritte.",
        "Standardsoftware bietet häufig einen guten Ausgangspunkt. Bei besonderen Anforderungen kann sie jedoch an ihre Grenzen stoßen. Individuelle Softwareentwicklung ermöglicht digitale Lösungen, die sich an Ihren Geschäftsprozessen orientieren – nicht umgekehrt.",
      ],
      groups: [
        {
          h3: "Typische Herausforderungen mit Standardsoftware",
          icon: "clock-alert",
          list: [
            { term: "Eingeschränkte Funktionen", text: "Wichtige Geschäftsprozesse lassen sich nicht vollständig abbilden." },
            { term: "Manuelle Datenübertragungen", text: "Informationen müssen zwischen Anwendungen übertragen werden." },
            { term: "Getrennte Systeme", text: "Fehlende Schnittstellen erschweren den Datenaustausch." },
            { term: "Hoher Anpassungsaufwand", text: "Individuelle Anforderungen sind nur eingeschränkt umsetzbar." },
            { term: "Wenig Flexibilität", text: "Neue Funktionen und Prozesse lassen sich schwer integrieren." },
          ],
        },
        {
          h3: "Ihre Vorteile mit individueller Software",
          icon: "sparkles",
          list: [
            { term: "Passgenaue Funktionen", text: "Die Anwendung wird für Ihre konkreten Anforderungen entwickelt." },
            { term: "Automatisierte Abläufe", text: "Wiederkehrende Arbeitsschritte lassen sich digital unterstützen." },
            { term: "Nahtlose Integrationen", text: "Bestehende Systeme können miteinander verbunden werden." },
            { term: "Zentrale Datenverfügbarkeit", text: "Informationen lassen sich übersichtlich zusammenführen." },
            { term: "Erweiterbare Lösungen", text: "Neue Anforderungen können bei der Weiterentwicklung berücksichtigt werden." },
          ],
        },
      ],
      after: ["AIXIK unterstützt Sie dabei, Herausforderungen zu analysieren und einen passenden technischen Ansatz zu entwickeln."],
    },
    {
      id: "leistungen",
      layout: "offers",
      h2: "Unsere Leistungen in der individuellen Softwareentwicklung",
      paras: ["Von der ersten Idee bis zur langfristigen Weiterentwicklung – wir entwickeln Softwarelösungen, die zu Ihren Unternehmenszielen passen."],
      groups: [
        {
          h3: "Webanwendungen und Unternehmenssoftware",
          icon: "globe",
          paras: [
            "Wir entwickeln individuelle Webanwendungen, die interne Abläufe vereinfachen, Informationen zentral bereitstellen und digitale Geschäftsmodelle ermöglichen.",
            "Dazu gehören Kunden- und Mitarbeiterportale, Management-Dashboards, Buchungssysteme und maßgeschneiderte Business-Anwendungen. Unsere Webanwendungen werden an die Anforderungen Ihrer Nutzer und Ihre bestehende Systemlandschaft angepasst.",
          ],
          cta: { label: "Mehr über Webanwendungen erfahren", to: "contact" },
        },
        {
          h3: "CRM- und ERP-Lösungen",
          icon: "layout-dashboard",
          paras: [
            "Ein CRM- oder ERP-System sollte Ihre Geschäftsprozesse unterstützen und nicht unnötig einschränken.",
            "AIXIK entwickelt individuelle CRM- und ERP-Module sowie Erweiterungen bestehender Systeme. Dazu gehören Funktionen für Kundenmanagement, Auftragsverwaltung, interne Workflows und strukturierte Datenverarbeitung.",
            "So lassen sich Geschäftsprozesse digitalisieren und vorhandene Anwendungen gezielt ergänzen.",
          ],
          cta: { label: "CRM- und ERP-Lösungen entdecken", to: "contact" },
        },
        {
          h3: "Mobile App-Entwicklung",
          icon: "smartphone",
          paras: [
            "Mit individuell entwickelten mobilen Anwendungen können Mitarbeiter und Kunden auch unterwegs auf wichtige Funktionen zugreifen.",
            "Wir entwickeln mobile Software für unterschiedliche Einsatzbereiche – von internen Anwendungen für Teams bis zu digitalen Kundenservices. Dabei berücksichtigen wir Benutzerfreundlichkeit, Geräteanforderungen, Datenverarbeitung und die Integration in vorhandene Systeme.",
          ],
          cta: { label: "Mobile Lösungen entdecken", to: "contact" },
        },
        {
          h3: "API-Entwicklung und Systemintegration",
          icon: "plug",
          paras: [
            "Wenn Unternehmensanwendungen nicht miteinander kommunizieren, entstehen Dateninseln und zusätzliche manuelle Arbeit.",
            "Wir entwickeln individuelle APIs und Schnittstellen, um CRM-, ERP-, Datenbank-, Cloud- und Webanwendungen miteinander zu verbinden. Das ermöglicht strukturierten Informationsaustausch und schafft eine Grundlage für effizientere digitale Prozesse.",
          ],
          cta: { label: "Systemintegrationen besprechen", to: "contact" },
        },
        {
          h3: "Modernisierung bestehender Software",
          icon: "history",
          paras: [
            "Ältere Anwendungen erfüllen häufig weiterhin wichtige Aufgaben, lassen sich jedoch nur eingeschränkt erweitern oder warten.",
            "AIXIK unterstützt Sie bei der technischen Modernisierung bestehender Software – von der Überarbeitung einzelner Komponenten bis zur schrittweisen Weiterentwicklung der Anwendungsarchitektur. Dabei berücksichtigen wir Ihre Systeme, Daten und Geschäftsprozesse.",
          ],
          cta: { label: "Softwaremodernisierung anfragen", to: "contact" },
        },
      ],
    },
    {
      layout: "cards",
      h2: "Neu entwickeln, integrieren oder modernisieren?",
      paras: ["Nicht jede geschäftliche Herausforderung erfordert eine vollständig neue Softwarelösung. Wir analysieren Ihre bestehenden Systeme und Anforderungen, um gemeinsam den passenden Entwicklungsansatz zu finden."],
      groups: [
        { h3: "Neue Software entwickeln", icon: "box", paras: ["Wenn Standardsoftware Ihre Anforderungen nicht erfüllt, entwickeln wir eine individuelle Anwendung mit den benötigten Funktionen, Benutzeroberflächen und Integrationen."] },
        { h3: "Bestehende Systeme integrieren", icon: "plug", paras: ["Wenn mehrere Anwendungen bereits wichtige Funktionen übernehmen, verbinden wir diese durch geeignete Schnittstellen und ergänzende Softwaremodule."] },
        { h3: "Vorhandene Software modernisieren", icon: "refresh-cw", paras: ["Wenn Ihre aktuelle Anwendung weiterhin benötigt wird, prüfen wir Möglichkeiten zur technischen Verbesserung, Erweiterung und schrittweisen Modernisierung."] },
      ],
      cta: { label: "Passende Softwarelösung besprechen", to: "contact" },
    },
    {
      layout: "steps",
      h2: "Von der Anforderung bis zum Go-live",
      paras: ["Ein transparenter Entwicklungsprozess, der sich an Ihren Zielen und technischen Anforderungen orientiert."],
      groups: [
        { h3: "Anforderungen verstehen", icon: "search", paras: ["Wir analysieren bestehende Prozesse, definieren wichtige Funktionen und klären, welche Nutzer, Daten und Systeme berücksichtigt werden müssen."] },
        { h3: "Lösung konzipieren", icon: "file-pen-line", paras: ["Auf Grundlage der Anforderungen entwickeln wir einen geeigneten technischen Ansatz. Dazu gehören Softwarearchitektur, Datenmodelle, Benutzeroberflächen, Schnittstellen und die Auswahl passender Technologien."] },
        { h3: "Schrittweise entwickeln", icon: "code", paras: ["Wir setzen vereinbarte Funktionen in nachvollziehbaren Entwicklungsabschnitten um. Regelmäßige Abstimmungen helfen, Rückmeldungen frühzeitig zu berücksichtigen."] },
        { h3: "Qualität prüfen", icon: "list-checks", paras: ["Vor der produktiven Einführung überprüfen wir die Software anhand der vereinbarten Anforderungen. Je nach Projekt führen wir Funktions-, Integrations- und weitere technische Prüfungen durch."] },
        { h3: "Einführen und weiterentwickeln", icon: "rocket", paras: ["Nach erfolgreicher Prüfung begleiten wir die Einführung Ihrer Anwendung. Auch danach können neue Funktionen integriert, Komponenten optimiert und die Software an veränderte Geschäftsanforderungen angepasst werden."] },
      ],
      cta: { label: "Ihr Softwareprojekt besprechen", to: "contact" },
    },
    {
      layout: "cards",
      h2: "Softwarelösungen für verschiedene Branchen",
      paras: ["Unternehmen unterschiedlicher Branchen stehen vor individuellen digitalen Herausforderungen. Deshalb entwickeln wir Software, die sich an tatsächlichen Einsatzbereichen und Arbeitsabläufen orientiert."],
      groups: [
        { h3: "E-Commerce", icon: "store", paras: ["Individuelle Plattformen für digitale Einkaufserlebnisse: Von Produktkonfiguratoren und Webanwendungen bis zu Schnittstellen für bestehende Shopsysteme ermöglichen individuelle Lösungen spezielle Funktionen und durchdachte Einkaufserlebnisse."] },
        { h3: "Immobilien", icon: "building", paras: ["Digitale Lösungen für Immobilienprozesse: Immobilienplattformen können Objektdaten, individuelle Suchfunktionen und digitale Kundeninteraktionen verbinden. Maßgeschneiderte Software unterstützt die strukturierte Verwaltung und Darstellung relevanter Informationen."] },
        { h3: "Dienstleistungsunternehmen", icon: "briefcase", paras: ["Software für effizientere Geschäftsabläufe: Individuelle Managementsysteme, Kundenportale und digitale Workflows können Termine, Aufgaben, Projekte und Informationen zentral organisieren."] },
      ],
    },
    {
      id: "projekte",
      layout: "cases",
      h2: "Software zum Ansehen, nicht nur Versprechen",
      paras: ["Entdecken Sie ausgewählte Softwareprojekte und technische Anwendungsbeispiele von AIXIK. Unsere Use Cases zeigen, wie individuelle Funktionen, benutzerfreundliche Oberflächen und moderne Softwarearchitekturen zusammenspielen können."],
      groups: [
        {
          h3: "Interaktive E-Commerce-Plattform",
          useCase: "stielvoll",
          paras: ["Ein digitales Einkaufserlebnis mit interaktiven 3D-Produktansichten und individuell gestalteten Funktionen. Das Projekt zeigt, wie spezielle Produktdarstellungen in eine benutzerorientierte E-Commerce-Anwendung integriert werden können."],
          cta: { label: "Projekt ansehen", to: "cases" },
        },
        {
          h3: "Digitale Immobilienplattform",
          useCase: "halverd",
          paras: ["Eine webbasierte Plattform zur strukturierten Darstellung und Suche von Immobilien. Individuelle Suchfunktionen und eine übersichtliche Benutzeroberfläche unterstützen die Navigation durch Objekte und Informationen."],
          cta: { label: "Projekt ansehen", to: "cases" },
        },
        {
          h3: "Individuelle Unternehmensanwendungen",
          allCases: true,
          icon: "layout-dashboard",
          paras: ["Dashboards, interne Verwaltungsoberflächen und datenbasierte Anwendungen können Informationen aus unterschiedlichen Geschäftsprozessen zusammenführen. Wir entwickeln solche Funktionen auf Grundlage der jeweiligen fachlichen und technischen Anforderungen."],
          cta: { label: "Weitere Softwarelösungen entdecken", to: "cases" },
        },
      ],
      cta: { label: "Alle Projekte ansehen", to: "cases" },
    },
    {
      layout: "cards",
      visual: "tools",
      h2: "Moderne Technologien für zukunftssichere Software",
      paras: ["Die Wahl der richtigen Technologie ist entscheidend für die langfristige Nutzbarkeit einer Softwarelösung. AIXIK orientiert sich bei der technischen Konzeption an Funktionen, Integrationen und Betriebsanforderungen des jeweiligen Projekts."],
      groups: [
        { h3: "Skalierbare Softwarearchitektur", icon: "layers-2", paras: ["Eine durchdachte Anwendungsstruktur schafft die Grundlage für zukünftige Erweiterungen und veränderte Anforderungen."] },
        { h3: "Sicherheit und Datenschutz", icon: "shield-check", paras: ["Zugriffskontrollen, sichere Datenübertragung und geeignete Verfahren zur Verarbeitung geschäftlicher Informationen werden entsprechend den Projektanforderungen berücksichtigt."] },
        { h3: "DSGVO-bewusste Entwicklung", icon: "lock-keyhole", paras: ["Wenn personenbezogene Daten verarbeitet werden, beziehen wir relevante datenschutzrechtliche Anforderungen frühzeitig in die technische Planung ein."] },
        { h3: "Qualitätssicherung", icon: "badge-check", paras: ["Funktionale Tests, Integrationsprüfungen und nachvollziehbare Entwicklungsprozesse unterstützen die technische Qualität der Anwendung."] },
        { h3: "Wartbare und dokumentierte Software", icon: "code-xml", paras: ["Nachvollziehbare Code-Strukturen, geeignete Dokumentation und klare technische Entscheidungen erleichtern die spätere Weiterentwicklung."] },
      ],
    },
    {
      layout: "cards",
      h2: "Warum AIXIK für Ihre individuelle Softwareentwicklung?",
      paras: ["AIXIK verbindet technische Umsetzung mit verständlicher Zusammenarbeit und einem klaren Blick auf die Anforderungen Ihres Unternehmens."],
      groups: [
        { h3: "Direkte Zusammenarbeit mit Entwicklern", icon: "users", paras: ["Sie können technische Anforderungen und offene Fragen direkt mit den beteiligten Entwicklern besprechen. Das erleichtert Abstimmungen und schafft Transparenz während der Umsetzung."] },
        { h3: "Geschäftsprozesse im Mittelpunkt", icon: "workflow", paras: ["Wir betrachten nicht nur einzelne Funktionen, sondern die Arbeitsabläufe, Nutzer und bestehenden Anwendungen, für die Ihre Software entwickelt wird."] },
        { h3: "Individuelle Lösungen statt unnötiger Komplexität", icon: "target", paras: ["Wir wählen technische Ansätze anhand Ihrer konkreten Anforderungen und prüfen, welche vorhandenen Systeme sinnvoll integriert oder erweitert werden können."] },
        { h3: "Langfristige Weiterentwicklung", icon: "trending-up", paras: ["Geschäftliche Anforderungen verändern sich. Deshalb achten wir auf eine nachvollziehbare technische Grundlage, die zukünftige Anpassungen unterstützt."] },
      ],
      cta: { label: "Mit AIXIK über Ihr Projekt sprechen", to: "contact" },
    },
  ],
  faq: {
    h2: "Häufig gestellte Fragen zur individuellen Softwareentwicklung",
    items: [
      { q: "Was ist individuelle Softwareentwicklung?", a: ["Individuelle Softwareentwicklung bezeichnet die Planung und Umsetzung von Software, deren Funktionen, Benutzeroberflächen und technische Architektur auf die Anforderungen eines Unternehmens zugeschnitten sind. Dazu gehören Webanwendungen, Unternehmensplattformen, CRM-/ERP-Erweiterungen und digitale Geschäftsprozesse."] },
      { q: "Für welche Unternehmen eignet sich individuelle Software?", a: ["Individuelle Software kann für kleine und mittelständische Unternehmen ebenso sinnvoll sein wie für größere Organisationen. Besonders geeignet ist sie, wenn spezielle Geschäftsprozesse digitalisiert, vorhandene Anwendungen integriert oder neue digitale Dienstleistungen entwickelt werden sollen."] },
      { q: "Können bestehende CRM-, ERP- und andere Systeme integriert werden?", a: ["Ja, sofern die technischen Voraussetzungen gegeben sind. Über APIs, Datenbankschnittstellen oder andere Integrationsverfahren können bestehende Anwendungen miteinander verbunden werden. Die Integrationsmöglichkeiten prüfen wir im Rahmen der technischen Anforderungsanalyse."] },
      { q: "Kann AIXIK bestehende Software modernisieren?", a: ["Ja. Bestehende Anwendungen können analysiert, erweitert und technisch modernisiert werden. Abhängig vom Zustand umfasst dies neue Funktionen, verbesserte Benutzeroberflächen, zusätzliche Schnittstellen oder die Modernisierung einzelner Komponenten."] },
      { q: "Wie lange dauert die Entwicklung individueller Software?", a: ["Die Entwicklungsdauer richtet sich nach Funktionsumfang, technischer Komplexität und benötigten Integrationen. Nach der Anforderungsanalyse lassen sich die Entwicklungsschritte definieren und ein realistischer Projektzeitplan erstellen."] },
      { q: "Muss die Software von Anfang an alle Funktionen enthalten?", a: ["Nein. Häufig ist es sinnvoll, zunächst die wichtigsten Funktionen umzusetzen und eine erste nutzbare Anwendung zu entwickeln. Diese kann anhand von Rückmeldungen schrittweise erweitert werden."] },
      { q: "Wie berücksichtigt AIXIK Datenschutz und Sicherheit?", a: ["Wir beziehen relevante Sicherheits- und Datenschutzanforderungen in die technische Konzeption ein. Je nach Projekt gehören dazu Berechtigungskonzepte, Authentifizierung, sichere Datenübertragung und Maßnahmen zum Umgang mit personenbezogenen Informationen."] },
      { q: "Wie starten wir ein Softwareprojekt mit AIXIK?", a: ["Beschreiben Sie uns Ihre Projektidee oder die Geschäftsprozesse, die Sie verbessern möchten. Im gemeinsamen Gespräch klären wir Anforderungen, technische Möglichkeiten und nächste sinnvolle Schritte."] },
    ],
  },
  closing: {
    h2: "Lassen Sie uns Ihre Softwareidee gemeinsam umsetzen",
    paras: [
      "Sie möchten individuelle Software entwickeln lassen, bestehende Anwendungen verbinden oder Ihre Unternehmenssoftware modernisieren?",
      "AIXIK unterstützt Sie von der ersten Anforderungsanalyse bis zur technischen Umsetzung und Weiterentwicklung Ihrer Softwarelösung.",
      "Sprechen Sie mit uns über Ihr Projekt. Gemeinsam finden wir den passenden technischen Ansatz für Ihre Anforderungen.",
    ],
    primary: { label: "Projekt unverbindlich anfragen", to: "contact" },
    secondary: { label: "Erstgespräch vereinbaren", to: "book" },
  },
};
