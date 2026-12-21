import type { PageDoc } from "./types";

/** English translation of the German Cloud-Infrastruktur page. */
export const cloudEn: PageDoc = {
  title: "Cloud Infrastructure for Businesses | AIXIK",
  meta: "AIXIK plans cloud infrastructure for businesses: hosting, cloud migration, databases, monitoring and tested backups. Discuss your project today.",
  h1: "Cloud Infrastructure for Businesses",
  hero: {
    subtitle: "A cloud environment that fits your software and your IT team.",
    paras: [
      "When deployments depend on individual people, alerts go nowhere or nobody knows whether a backup can be restored, operations become unnecessarily hard work. AIXIK plans and implements cloud infrastructure for businesses. We connect hosting, deployment, databases and monitoring so that your team can run and develop the environment reliably.",
      "Whether you are launching a new web application, migrating existing systems or want to bring order to a cloud environment that has grown over time: we first clarify what your application needs, which systems must keep running and who takes over operations after launch.",
    ],
    primary: { label: "Discuss your project, no obligation", to: "contact" },
  },
  sections: [
    {
      layout: "prose",
      h2: "When reworking your cloud infrastructure pays off",
      paras: [
        "A new platform on its own doesn't fix unclear responsibilities. Often the problem lies in manual releases, inconsistent settings or missing information when something breaks. We check which changes make a difference day to day and what can sensibly stay as it is.",
        "For example, a software team can check a new version in a test environment first and then release it following a documented process. An IT team with access rights that have grown over time can clearly define who may make changes and how they are tracked. And anyone who needs to back up data decides with us which data must be available again first in an emergency.",
      ],
    },
    {
      id: "services",
      layout: "offers",
      h2: "Our cloud services",
      groups: [
        {
          h3: "Hosting and deployment",
          icon: "server",
          paras: ["We set up suitable runtime environments for your applications and plan separate development, test and production environments when the project needs them. Automated deployment workflows can standardise recurring steps. We document how a version is released and, if needed, rolled back."],
        },
        {
          h3: "Database management and tested backups",
          icon: "database",
          paras: ["We plan database access, backup intervals and retention periods according to the agreed needs. In a restore test, we check whether the backed-up data can actually be restored. The result shows which steps work and where recovery still needs improving."],
        },
        {
          h3: "Cloud migration for applications and data",
          icon: "cloud-upload",
          paras: ["We support moves from an existing hosting or server environment as well as switches between cloud providers. We prioritise applications by their dependencies and plan the switch in stages. Before the cutover, we agree tests, maintenance windows and a fallback route with you."],
        },
        {
          h3: "Cloud monitoring and security",
          icon: "shield-check",
          paras: ["Together with your team, we define which services are monitored, which alerts trigger a response and who receives them. Roles and permissions, logging and encryption are part of the security concept, depending on requirements. If data needs to stay in the EU, we check the planned services and regions for this together with you."],
        },
      ],
    },
    {
      layout: "prose",
      visual: "tools",
      h2: "Cloud consulting: which platform suits your business?",
      paras: ["The choice starts with your application, not with a particular provider. We compare suitable options based on existing contracts, technical requirements, data locations, running costs and the effort for your team. This lets you decide whether to keep using existing systems, move certain services to the cloud or build a new environment."],
    },
    {
      layout: "steps",
      h2: "Cloud migration in four steps",
      groups: [
        { h3: "Step 1: Map systems and dependencies", paras: ["We review applications, databases, interfaces and access. Together, we decide which systems can move first, which must stay available and how your team will recognise a successful migration."] },
        { h3: "Step 2: Plan the target environment and fallback route", paras: ["We agree the architecture, permissions, migration order and maintenance windows. The fallback plan records when the cutover is stopped and how your team returns to the previous environment."] },
        { h3: "Step 3: Move applications and data step by step", paras: ["We set up the target environment, rehearse the process and carry out the agreed steps. After each stage, we check the relevant functions, interfaces and data before the next system follows."] },
        { h3: "Step 4: Accept, document and hand over", paras: ["We check the agreed acceptance criteria and document configuration, responsibilities and recovery routes. With your team, we clarify which tasks stay in-house and what support is wanted after go-live."] },
      ],
    },
    {
      layout: "prose",
      visual: "log",
      h2: "Infrastructure as code: configuration your team can take over",
      paras: ["Where it suits the project, we describe infrastructure configuration as code in a repository owned by your company. This makes changes reviewable and traceable. The documentation also explains how the environment is run and adjusted. That way, the knowledge doesn't stay with one person or an external provider."],
    },
    {
      layout: "prose",
      h2: "Cloud operations: run it yourself or get support",
      paras: ["After handover, you can run the environment yourself, share the tasks with us or engage AIXIK for agreed operational tasks. We record who handles, for example, monitoring, updates, backups and incidents. Response times and scope are agreed per project."],
    },
    {
      layout: "prose",
      h2: "Why AIXIK?",
      paras: ["You talk directly to the developers who plan and build your environment. When infrastructure and application need to change together, changes to interfaces, deployment and data flows can be planned together. Our custom software development and data analysis services fit in with this."],
    },
  ],
  faq: {
    h2: "Frequently asked questions about cloud infrastructure",
    items: [
      { q: "What does cloud infrastructure include?", a: ["Depending on the application, it includes servers or containers, databases, networking, permissions, deployment, backups and monitoring. The scope depends on the requirements of your operations."] },
      { q: "Which cloud providers does AIXIK work with?", a: ["We advise independently of any provider and take into account existing contracts, technical requirements and the way your team works. We work out with you during the project which platform is suitable."] },
      { q: "Can our data be stored in the EU?", a: ["An EU region can be chosen depending on the provider and service. We look not only at the storage location, but also at backups, logs and relevant data flows. We agree the right configuration and the contractual requirements with you."] },
      { q: "Does our application have to be offline during the cloud migration?", a: ["That depends on the application and its dependencies. We plan the cutover and agree any necessary maintenance windows in advance. A test run and a fallback plan help limit the risk."] },
      { q: "How long does a cloud migration take and what does it cost?", a: ["Key factors include the number of systems, the data volume, necessary adjustments and the testing. After the initial review, we can estimate the scope. We look at project effort and ongoing cloud costs separately."] },
      { q: "How do you check whether backups can be restored?", a: ["We restore agreed data or systems as a test. We document whether the test succeeded, how long it took and which steps would be needed before a production recovery."] },
      { q: "Can we take over the cloud infrastructure ourselves later?", a: ["Yes. We agree the handover in the project and document configuration and operating procedures. If infrastructure as code is used, your IT team can follow and develop the configuration in its own repository."] },
      { q: "Who handles monitoring and incidents after go-live?", a: ["We decide that with you before handover. Your team can run operations itself, share tasks with AIXIK or engage agreed operational services. Escalation routes and response times are clarified separately."] },
      { q: "How do we start a cloud project with AIXIK?", a: ["Tell us which applications you run, what should change and what is causing difficulties today. In the initial call, we clarify what information is needed for a review and which next step makes sense."] },
    ],
  },
  closing: {
    h2: "Let's plan your cloud infrastructure together",
    paras: ["Do you want to move an application to the cloud, simplify deployments or organise ongoing operations better? Briefly describe your situation. We'll discuss with you which systems need reviewing and where to start."],
    primary: { label: "Discuss your project, no obligation", to: "contact" },
  },
};
