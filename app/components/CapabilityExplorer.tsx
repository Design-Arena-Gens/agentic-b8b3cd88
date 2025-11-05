'use client';

import { useMemo, useState } from "react";

type Stage = "production" | "beta" | "ideation";

export type Capability = {
  id: string;
  title: string;
  summary: string;
  stage: Stage;
  expertise: string;
  evidence: string[];
  stack: string[];
};

export type CapabilityCluster = {
  id: string;
  title: string;
  description: string;
  capabilities: Capability[];
};

const stageLabel: Record<Stage, string> = {
  production: "Production Ready",
  beta: "In Beta",
  ideation: "Ideation Lab"
};

const badgePalette: Record<Stage, string> = {
  production: "badge badge-production",
  beta: "badge badge-beta",
  ideation: "badge badge-ideation"
};

const stageFilters: { id: "all" | Stage; label: string }[] = [
  { id: "all", label: "All confidence levels" },
  { id: "production", label: stageLabel.production },
  { id: "beta", label: stageLabel.beta },
  { id: "ideation", label: stageLabel.ideation }
];

interface CapabilityExplorerProps {
  clusters: CapabilityCluster[];
}

export function CapabilityExplorer({ clusters }: CapabilityExplorerProps) {
  const [activeCluster, setActiveCluster] = useState(
    clusters[0]?.id ?? ""
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [stageFilterValue, setStageFilterValue] =
    useState<(typeof stageFilters)[number]["id"]>("all");
  const [selectedStack, setSelectedStack] = useState<string | null>(null);

  const activeCapabilities = useMemo(() => {
    const cluster =
      clusters.find((item) => item.id === activeCluster) ?? clusters[0];
    return cluster?.capabilities ?? [];
  }, [activeCluster, clusters]);

  const stacks = useMemo(() => {
    const allStacks = clusters.flatMap((cluster) =>
      cluster.capabilities.flatMap((cap) => cap.stack)
    );

    return [...new Set(allStacks)].sort((a, b) => a.localeCompare(b));
  }, [clusters]);

  const filteredCapabilities = useMemo(() => {
    return activeCapabilities.filter((cap) => {
      const matchesStage =
        stageFilterValue === "all" || cap.stage === stageFilterValue;
      const matchesStack = !selectedStack || cap.stack.includes(selectedStack);
      const matchesSearch =
        searchTerm.trim().length === 0 ||
        cap.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cap.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cap.stack.some((tag) =>
          tag.toLowerCase().includes(searchTerm.toLowerCase())
        );

      return matchesStage && matchesStack && matchesSearch;
    });
  }, [activeCapabilities, searchTerm, stageFilterValue, selectedStack]);

  return (
    <section className="glass-panel capability-explorer">
      <div className="section-heading">
        <h2>Interactive capabilities explorer</h2>
        <p>
          Navigate the current skill surface area. Filter by maturity, stack, or
          search for exactly what you need built next.
        </p>
      </div>

      {clusters.length > 0 && (
        <div className="tab-bar" role="tablist" aria-label="Capability domains">
          {clusters.map((cluster) => {
            const isActive = cluster.id === activeCluster;

            return (
              <button
                key={cluster.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`tab ${isActive ? "tab-active" : ""}`}
                onClick={() => setActiveCluster(cluster.id)}
              >
                <span>{cluster.title}</span>
                <small>{cluster.description}</small>
              </button>
            );
          })}
        </div>
      )}

      <div className="explorer-controls">
        <label className="field search-field">
          <span>Search</span>
          <input
            type="search"
            placeholder="ship a SaaS dashboard, migrate API routes, deploy infra..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </label>

        <label className="field select-field">
          <span>Confidence</span>
          <select
            value={stageFilterValue}
            onChange={(event) =>
              setStageFilterValue(event.target.value as typeof stageFilterValue)
            }
          >
            {stageFilters.map((filter) => (
              <option key={filter.id} value={filter.id}>
                {filter.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="stack-cloud">
        <span>Stacks</span>
        <div className="stack-chips">
          <button
            type="button"
            className={`chip ${selectedStack === null ? "chip-active" : ""}`}
            onClick={() => setSelectedStack(null)}
          >
            All stacks
          </button>
          {stacks.map((tag) => (
            <button
              type="button"
              key={tag}
              className={`chip ${selectedStack === tag ? "chip-active" : ""}`}
              onClick={() =>
                setSelectedStack((current) =>
                  current === tag ? null : tag
                )
              }
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="capability-grid">
        {filteredCapabilities.map((capability) => (
          <article key={capability.id} className="capability-card">
            <header>
              <div>
                <h3>{capability.title}</h3>
                <p>{capability.summary}</p>
              </div>
              <span className={badgePalette[capability.stage]}>
                {stageLabel[capability.stage]}
              </span>
            </header>

            <dl className="meta">
              <div>
                <dt>Expert focus</dt>
                <dd>{capability.expertise}</dd>
              </div>
              <div>
                <dt>Stack</dt>
                <dd>{capability.stack.join(" · ")}</dd>
              </div>
            </dl>

            <ul>
              {capability.evidence.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}

        {filteredCapabilities.length === 0 && (
          <div className="empty-state">
            <h3>No capabilities match yet</h3>
            <p>
              Adjust filters or reach out with a custom requirement—the agent
              can synthesize a plan quickly.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
