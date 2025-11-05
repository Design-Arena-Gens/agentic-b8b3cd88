import { CapabilityExplorer, type CapabilityCluster } from "./components/CapabilityExplorer";

const capabilityClusters: CapabilityCluster[] = [
  {
    id: "product-build",
    title: "Product Build & Launch",
    description: "Ship polished user experiences end-to-end.",
    capabilities: [
      {
        id: "next-saas-starter",
        title: "Next.js SaaS foundations",
        summary:
          "Bootstrap production-grade SaaS apps with auth, billing, data models, and deployment pipelines wired on day one.",
        stage: "production",
        expertise: "Designing, scaffolding, and shipping React-based products",
        evidence: [
          "Generate accessible, responsive UI with Tailwind or CSS Modules",
          "Integrate Supabase or Prisma-backed data layers with migrations",
          "Automate CI/CD to Vercel or Fly.io with lint/test gates built in"
        ],
        stack: ["Next.js", "React", "TypeScript", "Prisma", "Supabase"]
      },
      {
        id: "design-system",
        title: "Design system codification",
        summary:
          "Translate brand guidelines into reusable tokens, components, and foundations for fast iteration.",
        stage: "beta",
        expertise: "Systematizing design language for product teams",
        evidence: [
          "Create token pipelines (colors, typography, spacing) with Style Dictionary",
          "Build Storybook catalogs with docs and usage guidelines",
          "Compose expressive component APIs with accessibility baked in"
        ],
        stack: ["Storybook", "TypeScript", "CSS Modules", "Radix UI"]
      },
      {
        id: "ai-workflows",
        title: "AI workflow assistants",
        summary:
          "Craft AI-augmented workflows that blend deterministic logic with LLM reasoning for real productivity gains.",
        stage: "beta",
        expertise: "Orchestrating LLM tools with reliable guardrails",
        evidence: [
          "Prototype agents using LangChain, OpenAI, or Vercel AI SDK",
          "Implement evaluation harnesses to measure quality drift",
          "Wrap flows with safe fallbacks, human-in-the-loop checkpoints"
        ],
        stack: ["Vercel AI SDK", "LangChain", "OpenAI", "Supabase", "Next.js"]
      }
    ]
  },
  {
    id: "platform",
    title: "Platform & APIs",
    description: "Architect backends that feel fast, secure, and observable.",
    capabilities: [
      {
        id: "api-platform",
        title: "API platform engineering",
        summary:
          "Design REST or GraphQL APIs with strong contracts, observability, and automated testing baked in.",
        stage: "production",
        expertise: "Crafting scalable services with clear SLAs",
        evidence: [
          "Define schemas with OpenAPI or Nexus and generate typed clients",
          "Instrument structured logging and tracing via OpenTelemetry",
          "Ship integration tests that guard critical workflows"
        ],
        stack: ["Node.js", "Next.js Route Handlers", "PostgreSQL", "OpenAPI"]
      },
      {
        id: "data-migration",
        title: "Data modeling & migrations",
        summary:
          "Refactor schemas safely, with backfilled data, observability, and rollback paths.",
        stage: "production",
        expertise: "Maintaining health of living databases",
        evidence: [
          "Plan phased rollouts with safe-swaps and dual-writes when needed",
          "Automate checks using Supabase or Prisma migration workflows",
          "Document breaking changes and runbooks for operators"
        ],
        stack: ["PostgreSQL", "Supabase", "Prisma", "Zod"]
      },
      {
        id: "reliability-tooling",
        title: "Reliability tooling",
        summary:
          "Implement observability, alerting, and progressive delivery that keep teams in control.",
        stage: "beta",
        expertise: "Site reliability and developer experience",
        evidence: [
          "Stand up Grafana dashboards, error boundaries, incident runbooks",
          "Wire feature flags and progressive rollout strategies",
          "Automate chaos checks and recovery drills"
        ],
        stack: ["Prometheus", "Grafana", "Sentry", "LaunchDarkly"]
      }
    ]
  },
  {
    id: "growth",
    title: "Growth & Operations",
    description: "Maximize leverage across GTM, docs, and enablement.",
    capabilities: [
      {
        id: "knowledge-systems",
        title: "Knowledge system curation",
        summary:
          "Organize playbooks, documentation, and onboarding into living systems teams can trust.",
        stage: "production",
        expertise: "Technical documentation and knowledge ops",
        evidence: [
          "Author API docs, tutorials, and migration guides tailored to your stack",
          "Build docs sites with search, versioning, and contribution pipelines",
          "Instrument analytics to monitor content performance"
        ],
        stack: ["Next.js", "MDX", "Contentlayer", "Algolia"]
      },
      {
        id: "experiment-loops",
        title: "Growth experiment loops",
        summary:
          "Run instrumented experiment cadences across marketing sites and product surfaces.",
        stage: "beta",
        expertise: "Product analytics and CRO",
        evidence: [
          "Construct experiment frameworks with LaunchDarkly or GrowthBook",
          "Model metrics pipelines feeding into dbt or Superset",
          "Summarize learnings with automated post-experiment reporting"
        ],
        stack: ["Next.js", "Segment", "GrowthBook", "dbt", "Superset"]
      },
      {
        id: "ops-automation",
        title: "Operations automation",
        summary:
          "Eliminate manual toil by wiring CRMs, support desks, and billing through resilient automations.",
        stage: "ideation",
        expertise: "Workflow automation and integrations",
        evidence: [
          "Prototype connectors with n8n or custom webhooks",
          "Keep human override controls and audit trails in place",
          "Measure automation effectiveness with lightweight analytics"
        ],
        stack: ["n8n", "Zapier", "HubSpot", "Stripe", "Next.js"]
      }
    ]
  }
];

const outcomeHighlights = [
  {
    label: "Speed",
    title: "Launch faster, stay adaptive",
    copy:
      "Iterate on product ideas with short feedback loops, deliberate scoping, and automatic scaffolding that keeps momentum."
  },
  {
    label: "Quality",
    title: "Ship with confidence",
    copy:
      "Guardrails include linting, type coverage, and automated testing so each delivery is ready for production."
  },
  {
    label: "Clarity",
    title: "Know the why behind the work",
    copy:
      "Each deliverable comes with clear context—what changed, why it matters, and how to evolve it further."
  }
];

const initiativeChecklist = [
  "Greenfield SaaS builds on Next.js or Remix",
  "Design system codification linked to tokens",
  "Docs and tutorials that keep up with releases",
  "Data migrations and refactors with rollback plans",
  "Experimentation rigs with meaningful instrumentation",
  "Automation of routine operations across GTM systems"
];

export default function Home() {
  return (
    <main>
      <header className="hero">
        <div className="hero-content">
          <span className="hero-highlight">Agentic engineering partner</span>
          <h1>
            Design, build, and launch software—guided by an autonomous coding
            agent that never sleeps.
          </h1>
          <p>
            From product vision to deployment, this agent can translate your
            intent into working systems: user interfaces, APIs, infrastructure,
            and even the playbooks that keep teams aligned.
          </p>

          <div className="hero-grid">
            <div className="stat-card">
              <span>Delivery time</span>
              <strong>Minutes → Production</strong>
              <small>Rapid iteration with automated validation.</small>
            </div>
            <div className="stat-card">
              <span>Coverage</span>
              <strong>Full-stack</strong>
              <small>Frontend, backend, infra, and ops in one loop.</small>
            </div>
            <div className="stat-card">
              <span>Collaboration</span>
              <strong>Async first</strong>
              <small>Share context-rich updates and diffs instantly.</small>
            </div>
          </div>
        </div>
      </header>

      <CapabilityExplorer clusters={capabilityClusters} />

      <section className="glass-panel">
        <div className="section-heading">
          <h2>Outcomes you can expect</h2>
          <p>
            Engagements focus on leverage—accelerating what matters while
            documenting what’s next. Each delivery is engineered to be easy to
            extend.
          </p>
        </div>
        <div className="value-grid">
          {outcomeHighlights.map((highlight) => (
            <article key={highlight.label} className="value-item">
              <span>{highlight.label}</span>
              <h3>{highlight.title}</h3>
              <p>{highlight.copy}</p>
            </article>
          ))}
        </div>

        <div className="cta-bar">
          <p>Ready to scope your next build? Share a brief or drop a repo link.</p>
          <a href="mailto:build@agentic.studio">Start a build request ↗</a>
        </div>
      </section>

      <section className="glass-panel">
        <div className="section-heading">
          <h2>Where this agent thrives</h2>
          <p>
            If you need momentum across multiple surfaces, here’s a quick view
            of the work already battle-tested.
          </p>
        </div>
        <div className="checklist">
          {initiativeChecklist.map((item, index) => (
            <div key={item} className="checklist-item">
              <span>{index + 1}</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        Let’s build the next thing. Specs, repos, or even napkin sketches are
        welcome.
      </footer>
    </main>
  );
}
