import type { PageDoc } from "./types";

/** English translation of the German Datenanalyse page. */
export const dataEn: PageDoc = {
  title: "Data Analysis for Businesses | AIXIK",
  meta: "Data analysis for businesses: connect data sources, ensure quality, build dashboards and develop forecasts. Discuss your project with AIXIK today.",
  h1: "Data Analysis for Businesses",
  hero: {
    subtitle: "Scattered data becomes clear answers for better decisions.",
    paras: [
      "Your business data sits in CRM, ERP and other applications, but important questions stay unanswered? AIXIK connects data sources, checks their quality and develops custom analyses, dashboards and reports. So that teams and decision-makers can work with numbers they can trace.",
      "Our approach starts with your questions – not with a particular tool. We help prepare data sensibly, define reliable KPIs and deliver results in a way your team can use.",
    ],
    primary: { label: "Discuss your data analysis project", to: "contact" },
    secondary: { label: "See our services", to: "offers" },
  },
  sections: [
    {
      layout: "compare",
      h2: "When the data is there, but the answers are missing",
      paras: [
        "Several systems can show different numbers for the same KPI. Manual exports take time, definitions are used inconsistently, and reports can only be produced with the help of individual employees.",
        "Professional data analysis for businesses creates a solid foundation: relevant sources are connected, gaps and duplicates checked, KPIs defined together and results presented clearly.",
      ],
      groups: [
        {
          h3: "What you gain from structured data analysis",
          icon: "sparkles",
          paras: ["Reliable KPIs instead of contradictory spreadsheets; traceable trends instead of isolated snapshots; dashboards for management and teams; repeatable reports and a data foundation that supports later analyses."],
        },
      ],
    },
    {
      id: "services",
      layout: "offers",
      h2: "Our data analysis and business intelligence services",
      groups: [
        {
          h3: "Data integration and data infrastructure",
          icon: "merge",
          paras: ["We set up data pipelines that regularly bring together information from agreed sources. On import, formats are standardised and data is checked for missing values, duplicate entries or conflicts. The infrastructure needed depends on the number, size and update frequency of the sources."],
        },
        {
          h3: "Business intelligence and reporting",
          icon: "chart-column",
          paras: ["Custom business intelligence solutions turn business questions into clear dashboards and reports. Together with your team, we define which KPIs matter, how they are calculated and which views different users need. Reports can be built so that teams can check and filter them themselves."],
        },
        {
          h3: "Data governance and access control",
          icon: "key-round",
          paras: ["Reliable analyses need clear rules. We consider who may access data, how long it is kept and where KPIs come from. The agreed rules are implemented technically and documented, so results can be checked later."],
        },
        {
          h3: "Predictive analytics and forecasts",
          icon: "trending-up",
          paras: ["Based on historical data, forecasts can be developed for things like demand, capacity or customer development. We assess the data available and explain the limits and uncertainties of the models. A forecast is a decision aid – not a guarantee of a future result."],
        },
      ],
    },
    {
      layout: "steps",
      h2: "From raw numbers to decisions: how an analysis project comes together",
      groups: [
        { h3: "Clarify the business question and KPIs", icon: "target", paras: ["Which decision should be improved? We define users, KPIs and the business terms behind each KPI."] },
        { h3: "Check data sources and quality", icon: "search-check", paras: ["We identify relevant systems, clean up problematic records and clarify the limitations of the information available."] },
        { h3: "Build the data flow and analysis", icon: "merge", paras: ["We connect sources, develop traceable calculations and check whether results match business expectations."] },
        { h3: "Test dashboards with users", icon: "layout-dashboard", paras: ["Reports and visualisations are tried out with the employees who will work with them later. Their feedback on presentation, filters and clarity is built in."] },
        { h3: "Document and keep developing", icon: "file-pen-line", paras: ["Data sources, KPI definitions and access rules are documented. New reports and KPIs can build on them."] },
      ],
    },
    {
      layout: "cards",
      h2: "Practical use cases for your business data",
      groups: [
        { h3: "Management and KPI dashboards", icon: "gauge", paras: ["Compare, for example, revenue trends, operational KPIs or the handling of open cases in one consistent view. Filters and definitions make sure different teams use the same terms."] },
        { h3: "Recurring business reporting", icon: "refresh-cw", paras: ["Instead of exporting data again for every report, agreed KPIs can be prepared regularly from aligned sources. This reduces manual handovers and makes comparisons over time easier."] },
        { h3: "Forecasts for planning and capacity", icon: "chart-line", paras: ["Historical trends can give indications of future demand or capacity. Before going live, we check how reliable the approach is in the specific context."] },
      ],
    },
    {
      layout: "prose",
      visual: "tools",
      h2: "Why AIXIK as your data analysis provider?",
      paras: [
        "We combine data analysis with software development. So besides the dashboard, we also look at the applications, data flows and technical dependencies your numbers come from.",
        "You work directly with the developers involved. We don't automatically recommend an extensive data platform: if a simple integration answers the business question, it is often the better solution. Existing reporting tools can be included.",
      ],
    },
    {
      layout: "prose",
      visual: "log",
      h2: "Data protection and traceable data processing",
      paras: ["When analyses involve personal data, we follow data minimisation, clear permissions and – where appropriate – aggregated or pseudonymised views. The specific measures needed depend on the type of data and its planned use."],
    },
  ],
  faq: {
    h2: "Frequently asked questions about data analysis",
    items: [
      { q: "What is data analysis for businesses?", a: ["Businesses examine data from their systems to spot trends, check KPIs and back up decisions better. This includes data preparation, evaluation and clear reporting."] },
      { q: "What is the difference between data analysis and business intelligence?", a: ["Data analysis answers specific questions with the help of data. Business intelligence provides data, KPIs and reports so that this information can be used regularly to run the business."] },
      { q: "Can existing CRM and ERP systems be connected?", a: ["If suitable interfaces or export options are available, data from existing applications can be included. We check data quality, permissions and update options."] },
      { q: "Do we need a data warehouse for data analysis?", a: ["Not always. With few data sources, a simpler architecture is often enough. The technical solution depends on volume, queries, access needs and growth plans."] },
      { q: "Can we use our existing reporting tools?", a: ["Yes, as long as they meet the requirements. We can align data flows and reports with existing tools or evaluate alternatives together."] },
      { q: "How reliable are predictive analytics forecasts?", a: ["That depends mainly on data quality, the time span covered and how stable the influencing factors are. We explain what each model can tell you and where its limits are."] },
      { q: "How is data quality checked?", a: ["We look at missing values, duplicates, contradictory definitions and implausible trends. The checking rules depend on the use case."] },
      { q: "How does AIXIK protect confidential business data?", a: ["We take into account defined access rights, data origin and retention rules. For personal data, project-specific data protection requirements are checked."] },
      { q: "How do we start a data analysis project?", a: ["Tell us your most important business question and the systems you have. We discuss the data situation and which first analyses can sensibly be delivered."] },
    ],
  },
  closing: {
    h2: "Make your data the basis for decisions",
    paras: ["Do you want to bring data sources together, make reports easier to understand or develop forecasts for your planning? Talk to AIXIK about the sensible next step for your data analysis project."],
    primary: { label: "Discuss your project, no obligation", to: "contact" },
    secondary: { label: "Get in touch", to: "email" },
  },
};
