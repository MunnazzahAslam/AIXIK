import type { PageDoc } from "./types";

/** English translation of the German Individuelle Softwareentwicklung page. */
export const softwareEn: PageDoc = {
  title: "Custom Software Development for Businesses | AIXIK",
  meta: "Custom software development for businesses: web apps, CRM and ERP systems built to fit. Work directly with developers. Request your project today!",
  h1: "Custom Software Development for Businesses",
  hero: {
    subtitle: "Software that fits your business.",
    paras: [
      "Do you want software that simplifies your business processes and fits sensibly into your existing IT landscape?",
      "AIXIK develops custom software solutions for businesses – from tailored web applications and CRM/ERP systems to mobile apps and complex interfaces.",
      "We combine technical expertise with a clear understanding of your requirements. The result is digital solutions that support your day-to-day work.",
    ],
    benefits: [
      { term: "Tailored solutions", text: "Features shaped by your requirements." },
      { term: "Direct developer contact", text: "Short lines of communication and transparent collaboration." },
      { term: "Integrate existing systems", text: "Connect applications and data with each other." },
      { term: "Long-term development", text: "Maintainable software architecture with room for new requirements." },
    ],
    primary: { label: "Discuss your project, no obligation", to: "contact" },
    secondary: { label: "See our projects", to: "cases" },
  },
  sections: [
    {
      layout: "compare",
      h2: "When standard software is no longer enough",
      paras: [
        "Many businesses use different applications to organise their daily processes. When systems don't communicate with each other, information has to be entered more than once or important features are missing, unnecessary work steps appear.",
        "Standard software is often a good starting point. With special requirements, however, it can reach its limits. Custom software development makes digital solutions possible that follow your business processes – not the other way round.",
      ],
      groups: [
        {
          h3: "Typical challenges with standard software",
          icon: "clock-alert",
          list: [
            { term: "Limited features", text: "Important business processes can't be fully mapped." },
            { term: "Manual data transfers", text: "Information has to be moved between applications." },
            { term: "Separate systems", text: "Missing interfaces make data exchange harder." },
            { term: "High customisation effort", text: "Individual requirements can only be met to a limited extent." },
            { term: "Little flexibility", text: "New features and processes are hard to integrate." },
          ],
        },
        {
          h3: "Your benefits with custom software",
          icon: "sparkles",
          list: [
            { term: "Features that fit", text: "The application is developed for your specific requirements." },
            { term: "Automated workflows", text: "Recurring work steps can be supported digitally." },
            { term: "Seamless integrations", text: "Existing systems can be connected with each other." },
            { term: "Central access to data", text: "Information can be brought together clearly." },
            { term: "Extensible solutions", text: "New requirements can be taken into account as the software evolves." },
          ],
        },
      ],
      after: ["AIXIK helps you analyse your challenges and develop a suitable technical approach."],
    },
    {
      id: "services",
      layout: "offers",
      h2: "Our custom software development services",
      paras: ["From the first idea to long-term development – we build software solutions that fit your business goals."],
      groups: [
        {
          h3: "Web applications and business software",
          icon: "globe",
          paras: [
            "We develop custom web applications that simplify internal processes, make information available in one place and enable digital business models.",
            "These include customer and employee portals, management dashboards, booking systems and tailored business applications. Our web applications are adapted to the needs of your users and your existing system landscape.",
          ],
          cta: { label: "Learn more about web applications", to: "contact" },
        },
        {
          h3: "CRM and ERP solutions",
          icon: "layout-dashboard",
          paras: [
            "A CRM or ERP system should support your business processes, not restrict them unnecessarily.",
            "AIXIK develops custom CRM and ERP modules as well as extensions to existing systems. These include features for customer management, order management, internal workflows and structured data processing.",
            "This lets you digitise business processes and add exactly what your existing applications are missing.",
          ],
          cta: { label: "Explore CRM and ERP solutions", to: "contact" },
        },
        {
          h3: "Mobile app development",
          icon: "smartphone",
          paras: [
            "With custom mobile applications, employees and customers can reach important features on the go.",
            "We develop mobile software for different uses – from internal applications for teams to digital customer services. We take usability, device requirements, data processing and integration with existing systems into account.",
          ],
          cta: { label: "Explore mobile solutions", to: "contact" },
        },
        {
          h3: "API development and system integration",
          icon: "plug",
          paras: [
            "When business applications don't communicate with each other, data silos and extra manual work appear.",
            "We develop custom APIs and interfaces to connect CRM, ERP, database, cloud and web applications. This enables a structured exchange of information and lays the groundwork for more efficient digital processes.",
          ],
          cta: { label: "Discuss system integrations", to: "contact" },
        },
        {
          h3: "Modernising existing software",
          icon: "history",
          paras: [
            "Older applications often still do important work, but they can only be extended or maintained to a limited extent.",
            "AIXIK supports you with the technical modernisation of existing software – from reworking individual components to developing the application architecture step by step. We take your systems, data and business processes into account.",
          ],
          cta: { label: "Ask about software modernisation", to: "contact" },
        },
      ],
    },
    {
      layout: "cards",
      h2: "Build new, integrate or modernise?",
      paras: ["Not every business challenge needs a completely new software solution. We analyse your existing systems and requirements to find the right development approach together."],
      groups: [
        { h3: "Build new software", icon: "box", paras: ["If standard software doesn't meet your requirements, we develop a custom application with the features, user interfaces and integrations you need."] },
        { h3: "Integrate existing systems", icon: "plug", paras: ["If several applications already handle important tasks, we connect them through suitable interfaces and additional software modules."] },
        { h3: "Modernise existing software", icon: "refresh-cw", paras: ["If your current application is still needed, we look at ways to improve, extend and gradually modernise it."] },
      ],
      cta: { label: "Discuss the right software solution", to: "contact" },
    },
    {
      layout: "steps",
      h2: "From requirements to go-live",
      paras: ["A transparent development process guided by your goals and technical requirements."],
      groups: [
        { h3: "Understand the requirements", icon: "search", paras: ["We analyse existing processes, define the key features and clarify which users, data and systems need to be considered."] },
        { h3: "Design the solution", icon: "file-pen-line", paras: ["Based on the requirements, we develop a suitable technical approach. This covers the software architecture, data models, user interfaces, interfaces to other systems and the choice of technologies."] },
        { h3: "Develop step by step", icon: "code", paras: ["We build the agreed features in clear development stages. Regular check-ins help us take feedback into account early."] },
        { h3: "Check the quality", icon: "list-checks", paras: ["Before going live, we check the software against the agreed requirements. Depending on the project, we run functional, integration and other technical tests."] },
        { h3: "Launch and keep developing", icon: "rocket", paras: ["Once testing is complete, we support the launch of your application. After that, new features can be added, components optimised and the software adapted to changing business needs."] },
      ],
      cta: { label: "Discuss your software project", to: "contact" },
    },
    {
      layout: "cards",
      h2: "Software solutions for different industries",
      paras: ["Businesses in different industries face their own digital challenges. That's why we develop software around real uses and workflows."],
      groups: [
        { h3: "E-commerce", icon: "store", paras: ["Custom platforms for digital shopping experiences: from product configurators and web applications to interfaces for existing shop systems, custom solutions make special features and well-designed shopping experiences possible."] },
        { h3: "Real estate", icon: "building", paras: ["Digital solutions for real estate processes: property platforms can combine property data, custom search features and digital customer interaction. Tailored software supports the structured management and presentation of relevant information."] },
        { h3: "Service businesses", icon: "briefcase", paras: ["Software for more efficient operations: custom management systems, customer portals and digital workflows can organise appointments, tasks, projects and information in one place."] },
      ],
    },
    {
      id: "projects",
      layout: "cases",
      h2: "Software you can see, not just promises",
      paras: ["Explore selected software projects and technical examples from AIXIK. Our use cases show how custom features, user-friendly interfaces and modern software architecture can work together."],
      groups: [
        {
          h3: "Interactive e-commerce platform",
          useCase: "stielvoll",
          paras: ["A digital shopping experience with interactive 3D product views and custom-designed features. The project shows how special product presentations can be built into a user-focused e-commerce application."],
          cta: { label: "View project", to: "cases" },
        },
        {
          h3: "Digital real estate platform",
          useCase: "halverd",
          paras: ["A web-based platform for presenting and searching properties in a structured way. Custom search features and a clear user interface help visitors navigate properties and information."],
          cta: { label: "View project", to: "cases" },
        },
        {
          h3: "Custom business applications",
          allCases: true,
          icon: "layout-dashboard",
          paras: ["Dashboards, internal admin interfaces and data-driven applications can bring together information from different business processes. We build such features based on the specific business and technical requirements."],
          cta: { label: "Explore more software solutions", to: "cases" },
        },
      ],
      cta: { label: "View all projects", to: "cases" },
    },
    {
      layout: "cards",
      visual: "tools",
      h2: "Modern technology for future-proof software",
      paras: ["Choosing the right technology is crucial for how long a software solution stays useful. AIXIK bases its technical design on the features, integrations and operating requirements of each project."],
      groups: [
        { h3: "Scalable software architecture", icon: "layers-2", paras: ["A well-thought-out application structure lays the groundwork for future extensions and changing requirements."] },
        { h3: "Security and data protection", icon: "shield-check", paras: ["Access controls, secure data transfer and suitable procedures for processing business information are considered according to the project's requirements."] },
        { h3: "GDPR-aware development", icon: "lock-keyhole", paras: ["When personal data is processed, we include the relevant data protection requirements in the technical planning early on."] },
        { h3: "Quality assurance", icon: "badge-check", paras: ["Functional tests, integration checks and transparent development processes support the technical quality of the application."] },
        { h3: "Maintainable, documented software", icon: "code-xml", paras: ["Clear code structure, suitable documentation and well-reasoned technical decisions make later development easier."] },
      ],
    },
    {
      layout: "cards",
      h2: "Why AIXIK for your custom software development?",
      paras: ["AIXIK combines technical delivery with clear collaboration and a sharp focus on what your business needs."],
      groups: [
        { h3: "Work directly with developers", icon: "users", paras: ["You can discuss technical requirements and open questions directly with the developers involved. That makes coordination easier and keeps delivery transparent."] },
        { h3: "Business processes at the centre", icon: "workflow", paras: ["We don't just look at individual features, but at the workflows, users and existing applications your software is being built for."] },
        { h3: "Custom solutions without unnecessary complexity", icon: "target", paras: ["We choose technical approaches based on your specific requirements and check which existing systems can sensibly be integrated or extended."] },
        { h3: "Long-term development", icon: "trending-up", paras: ["Business requirements change. That's why we make sure there is a clear technical foundation that supports future changes."] },
      ],
      cta: { label: "Talk to AIXIK about your project", to: "contact" },
    },
  ],
  faq: {
    h2: "Frequently asked questions about custom software development",
    items: [
      { q: "What is custom software development?", a: ["Custom software development means planning and building software whose features, user interfaces and technical architecture are tailored to a company's requirements. This includes web applications, business platforms, CRM/ERP extensions and digital business processes."] },
      { q: "Which businesses is custom software suitable for?", a: ["Custom software can make sense for small and medium-sized businesses as well as for larger organisations. It is particularly suitable when specific business processes need to be digitised, existing applications integrated or new digital services developed."] },
      { q: "Can existing CRM, ERP and other systems be integrated?", a: ["Yes, as long as the technical requirements are met. Existing applications can be connected through APIs, database interfaces or other integration methods. We check the integration options as part of the technical requirements analysis."] },
      { q: "Can AIXIK modernise existing software?", a: ["Yes. Existing applications can be analysed, extended and technically modernised. Depending on their condition, this covers new features, improved user interfaces, additional interfaces or the modernisation of individual components."] },
      { q: "How long does it take to develop custom software?", a: ["Development time depends on the scope of features, technical complexity and the integrations needed. After the requirements analysis, the development steps can be defined and a realistic project schedule drawn up."] },
      { q: "Does the software need to include every feature from the start?", a: ["No. It often makes sense to build the most important features first and develop a first usable application. It can then be extended step by step based on feedback."] },
      { q: "How does AIXIK handle data protection and security?", a: ["We include the relevant security and data protection requirements in the technical design. Depending on the project, this covers permission concepts, authentication, secure data transfer and measures for handling personal information."] },
      { q: "How do we start a software project with AIXIK?", a: ["Describe your project idea or the business processes you want to improve. In a conversation, we clarify requirements, technical options and sensible next steps."] },
    ],
  },
  closing: {
    h2: "Let's bring your software idea to life together",
    paras: [
      "Do you want custom software developed, existing applications connected or your business software modernised?",
      "AIXIK supports you from the first requirements analysis through to the technical delivery and further development of your software solution.",
      "Talk to us about your project. Together, we'll find the right technical approach for your requirements.",
    ],
    primary: { label: "Request your project, no obligation", to: "contact" },
    secondary: { label: "Book an initial call", to: "book" },
  },
};
