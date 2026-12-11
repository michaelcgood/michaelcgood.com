/** One social card per page; rendered at build time to /og/<slug>.png. */
export const ogCards = {
  home: {
    kicker: "Principal Architect · Vector Access Group",
    title: "Deterministic Authorization & Governance for AI Agents and Non-Human Identities",
    alt: "Michael Good: deterministic authorization and governance for AI agents and non-human identities",
  },
  research: {
    kicker: "Standards & Research",
    title: "NIST NCCoE, OWASP NHI & Agentic Top 10, OASIS XACML",
    alt: "Michael Good: standards and research",
  },
  nccoe: {
    kicker: "NIST NCCoE · Technical comment",
    title: "Per-call authorization for AI agents: sponsor binding, session taint, verified policy-as-code",
    alt: "NIST NCCoE technical comment on AI agent identity and authorization by Michael Good",
  },
  guardrails: {
    kicker: "OWASP ASI02 · ASI03 · MCP security",
    title: "Deterministic guardrails at the MCP tool-call boundary: 3 records exfiltrated without, 0 with",
    alt: "Deterministic guardrails at the MCP tool-call boundary, by Michael Good",
  },
  speaking: {
    kicker: "Speaking & Media Kit",
    title: "Why LLMs can't police LLMs, and what deterministic authorization looks like",
    alt: "Michael Good speaking and media kit",
  },
  advisory: {
    kicker: "Board & Executive Advisory",
    title: "AI agent risk governance, zero-trust IAM and regulated-market readiness",
    alt: "Michael Good board and executive advisory",
  },
} as const;

export type OgSlug = keyof typeof ogCards;
