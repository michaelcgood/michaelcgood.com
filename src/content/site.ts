/**
 * Single source of truth for every fact on michaelcgood.com.
 * Pages, JSON-LD, /llms.txt and /llms-full.txt all read from here,
 * so a credential changed here changes everywhere.
 *
 * Patent rule: cite ONLY U.S. Patent 10,606,957 B1.
 */

// ── Profile links and portrait ──────────────────────────────────────────────
/** LinkedIn profile URL. Set to null to omit it everywhere. */
export const LINKEDIN_URL: string | null = "https://www.linkedin.com/in/michael-good-identity-access/";
export const ORCID_URL = "https://orcid.org/0009-0006-6451-4758";
export const ORCID_ID = "0009-0006-6451-4758";
/** Display portrait (800px) and the full-resolution download linked from /speaking. */
export const HEADSHOT = {
  src: "/headshot.jpg",
  hiRes: "/headshot-2048.jpg",
  isPlaceholder: false,
  width: 800,
  height: 800,
};
// ────────────────────────────────────────────────────────────────────────────

export const SITE_URL = "https://michaelcgood.com";

export const person = {
  name: "Michael Good",
  jobTitle: "Principal Architect",
  org: { name: "Vector Access Group", url: "https://vectoraccessgroup.com" },
  email: "michael@vectoraccessgroup.com",
  tagline:
    "Deterministic Authorization & Governance for AI Agents and Non-Human Identities",
  summary:
    "Principal Architect at Vector Access Group and co-creator of Raivana. Twelve-plus years in federal and enterprise identity and access management, including Senior IAM Architect at the Office of the U.S. Senate Sergeant at Arms. CISSP since 2016, co-inventor of U.S. Patent 10,606,957 B1, contributor to OASIS XACML, and author of AI agent authorization proposals to OpenID AuthZEN and OWASP and of a technical comment to NIST NCCoE.",
};

export const links = {
  github: "https://github.com/michaelcgood",
  raivanaRepo: "https://github.com/michaelcgood/raivana",
  raivanaReport: "https://michaelcgood.github.io/raivana/",
  patent: "https://patents.google.com/patent/US10606957B1",
  orcid: ORCID_URL,
  vag: "https://vectoraccessgroup.com",
  authzenVectors: "https://github.com/openid/authzen/issues/823",
  owaspAcsProposal: "https://github.com/GenAI-Security-Project/agent-control-standard/issues/886",
  owaspNhi: "https://owasp.org/www-project-non-human-identities-top-10/",
  owaspAgentic:
    "https://genai.owasp.org/initiatives/agentic-security-initiative/",
};

export const mailto = (subject: string) =>
  `mailto:${person.email}?subject=${encodeURIComponent(subject)}`;

export const sameAs = [
  links.github,
  links.patent,
  links.raivanaRepo,
  links.vag,
  ORCID_URL,
  ...(LINKEDIN_URL ? [LINKEDIN_URL] : []),
];

export const patent = {
  number: "U.S. Patent 10,606,957 B1",
  short: "US 10,606,957 B1",
  title:
    "Method and system for translating natural language policy to logical access control policy",
  role: "Co-inventor",
  url: links.patent,
};

/** Active certifications only. Remove an entry when it lapses. CISSP: current cycle ends August 31, 2028. */
export const certification = {
  short: "CISSP",
  name: "Certified Information Systems Security Professional",
  issuer: { name: "ISC2", url: "https://www.isc2.org" },
  since: "2016",
};

export const credibilityStrip = [
  "Former U.S. Senate Senior IAM Architect",
  "U.S. Patent 10,606,957 B1",
  "OASIS XACML TC",
  "NIST, AuthZEN & OWASP submissions",
];

export const career = [
  {
    role: "Principal Architect",
    org: "Vector Access Group",
    detail:
      "Enterprise IAM architecture audits, policy-as-code and AI agent authorization.",
  },
  {
    role: "Co-Creator",
    org: "Raivana",
    detail:
      "Open-source (Apache-2.0) NHI inventory, deterministic policy compiler and MCP tool-call guard.",
  },
  {
    role: "Senior IAM Architect",
    org: "Office of the U.S. Senate Sergeant at Arms",
    detail:
      "Governed the identity lifecycle for 12,000+ personnel; led a 15,000+ identity migration across SailPoint, Okta, Entra ID and PKI.",
  },
  {
    role: "Zero Trust & ABAC Solutions Architect",
    org: "Federal, DoD and Intelligence Community programs",
    detail: "Axiomatics, NTT Data Federal and the IRS.",
  },
];

export const standards = [
  {
    id: "OASIS XACML TC",
    name: "OASIS XACML Technical Committee",
    role: "Contributor",
  },
  {
    id: "NIST SP 800-162",
    name: "Guide to Attribute Based Access Control (ABAC)",
    role: "Advisory experience",
  },
  {
    id: "NIST NCCoE",
    name: "Software and AI Agent Identity and Authorization",
    role: "Author, technical comment",
  },
  {
    id: "OpenID AuthZEN",
    name: "Authorization API",
    role: "Author, proposed AI agent session test vectors",
  },
  {
    id: "OWASP ACS",
    name: "OWASP Agent Control Standard",
    role: "Author, proposed session-state test cases",
  },
  {
    id: "OWASP NHI Top 10",
    name: "OWASP Non-Human Identities Top 10",
    role: "Author, policy-as-code proposals",
  },
  {
    id: "OWASP ASI",
    name: "OWASP Top 10 for Agentic Applications",
    role: "Author, authorization patterns for ASI02 and ASI03",
  },
];

export const pillars = [
  {
    n: "01",
    title: "AI Agent & Non-Human Identity Authorization",
    body: "Per-call authorization for autonomous agents at the policy enforcement point, using the agent's identity, its sponsoring principal, the target resource and the session's taint. No model in the decision path.",
    tags: ["MCP", "NHI", "Session taint", "Delegation chains"],
  },
  {
    n: "02",
    title: "Policy-as-Code & Federal Zero Trust",
    body: "Attribute-based access control from SP 800-162 to production: policy written once, compiled deterministically, statically analyzed for conflicts and verified across engines.",
    tags: ["NGAC", "XACML", "Cedar", "OPA/Rego"],
  },
  {
    n: "03",
    title: "Standards & Open-Source Leadership",
    body: "Contributor to OASIS XACML and author of AI agent authorization proposals to OpenID AuthZEN, OWASP and NIST NCCoE, backed by an open, reproducible reference implementation.",
    tags: ["OASIS", "OpenID AuthZEN", "NIST NCCoE", "OWASP"],
  },
];

export const raivana = {
  name: "Raivana",
  license: "Apache-2.0",
  summary:
    "Open-source, offline tool for governing non-human identities and AI agents. No model is involved in any authorization decision.",
  features: [
    "Read-only inventory of non-human identities and MCP server configurations: AWS IAM, GitHub, Okta, Entra ID and local AI clients.",
    "Deterministic, offline compilation of reviewed plain-English policy to NGAC (PML), XACML 3.0, Cedar and Rego through one intermediate representation.",
    "Static conflict analysis with witness requests, and differential verification against Cedar and OPA.",
    "A tool-call guard exposed to agents over MCP.",
  ],
};

export const nccoe = {
  path: "/research/nist-nccoe-agent-identity/",
  title:
    "Technical comment on Accelerating the Adoption of Software and Artificial Intelligence Agent Identity and Authorization",
  shortTitle: "NIST NCCoE Technical Comment: AI Agent Identity & Authorization",
  conceptPaper:
    "Accelerating the Adoption of Software and Artificial Intelligence Agent Identity and Authorization (NCCoE concept paper, February 5, 2026)",
  submittedTo:
    "NIST National Cybersecurity Center of Excellence (NCCoE), Software and AI Agent Identity and Authorization project",
  submittedToEmail: "AI-Identity@nist.gov",
  date: "2026-12-11",
  dateDisplay: "December 11, 2026",
  reference:
    "Continuing stakeholder input following the February 5, 2026 NCCoE concept paper (formal comment window closed April 2, 2026)",
  sections: "Concept paper §4 Authorization, §5 Auditing and non-repudiation, §6 Prompt injection prevention and mitigation",
  metaDescription:
    "Michael Good's technical comment to NIST NCCoE on AI agent identity and authorization: per-call ABAC, sponsor binding, session taint and verified policy-as-code.",
  abstract:
    "Recommends authorizing every AI agent tool call at a policy enforcement point against attribute-based policy (SP 800-162 / NGAC) that carries the agent's identity, its sponsoring principal, the target resource and session taint; computing effective authority as the intersection along the delegation chain; treating agent authorization policy as compiled, statically analyzed code verified across NGAC, XACML, Cedar and Rego; and logging decisions as replayable evidence for audit and prompt-injection containment.",
  keywords: [
    "AI agent authorization",
    "non-human identity",
    "ABAC",
    "NGAC",
    "XACML",
    "Cedar",
    "OPA Rego",
    "Model Context Protocol",
    "lethal trifecta",
    "prompt injection",
    "NIST NCCoE",
  ],
};

export const guardrails = {
  path: "/research/mcp-deterministic-guardrails/",
  mdPath: "/research/mcp-deterministic-guardrails.md",
  contentFile: "mcp-deterministic-guardrails.md",
  title: "Deterministic Guardrails at the MCP Tool-Call Boundary",
  shortTitle: "Deterministic Guardrails at the MCP Tool-Call Boundary",
  subtitle:
    "A practitioner pattern for OWASP ASI02 Tool Misuse and Exploitation and ASI03 Identity and Privilege Abuse",
  date: "2026-12-11",
  dateDisplay: "December 11, 2026",
  scope:
    "OWASP Top 10 for Agentic Applications (ASI02: Tool Misuse and Exploitation, ASI03: Identity and Privilege Abuse) and MCP tool-call authorization",
  disclosure:
    "The author co-authors Raivana (Apache-2.0), cited here as an inspectable, offline reference implementation. The pattern itself is implementation-neutral.",
  metaDescription:
    "A deterministic policy enforcement point at the MCP tool-call boundary stops lethal-trifecta exfiltration: session taint, compiled Cedar and Rego, reproducible decision logs. OWASP ASI02 and ASI03.",
  abstract:
    "Places a policy enforcement point at the MCP tool-call boundary that decides each call from the agent's identity, the tool, the destination and the session's taint state (private data plus untrusted input), using policy compiled from reviewed plain-English rules to Cedar and OPA/Rego. In a reproducible side-by-side run, the same injected (scripted) agent exfiltrates 3 customer records without the guard and 0 with it. Includes the compiled policy, the decision record, a hardening step for GET-based exfiltration and the pattern's known limits.",
  keywords: [
    "MCP security",
    "Model Context Protocol",
    "AI agent authorization",
    "lethal trifecta",
    "prompt injection",
    "tool misuse",
    "OWASP ASI02",
    "OWASP ASI03",
    "policy enforcement point",
    "Cedar",
    "OPA Rego",
    "policy as code",
  ],
  citations: [
    "OWASP Top 10 for Agentic Applications 2026",
    "Simon Willison, \"The lethal trifecta for AI agents\"",
  ],
};

/**
 * "State of MCP Security (2026)". The report text and every number come from the locked files in
 * src/content/state-of-mcp-security/ (see src/lib/mcpStudy.ts); only static facts live here.
 */
export const mcpStudy = {
  path: "/research/state-of-mcp-security/",
  mdPath: "/research/state-of-mcp-security.md",
  pdfPath: "/research/state-of-mcp-security/state-of-mcp-security-2026.pdf",
  chartPath: (slug: string, ext: "svg" | "png") =>
    ext === "svg"
      ? `/research/state-of-mcp-security/charts/${slug}.svg`
      : `/research/state-of-mcp-security/charts/${slug}-1200x675.png`,
  title: "State of MCP Security (2026)",
  date: "2026-12-16",
  dateDisplay: "December 16, 2026",
  benchmarkUrl: "https://github.com/michaelcgood/raivana/tree/main/benchmarks/mcp-top-100",
  remediationUrl: "https://github.com/michaelcgood/raivana/tree/main/benchmarks/mcp-top-100/remediation",
  authzenGuideUrl: "https://michaelcgood.github.io/raivana/authzen/",
  /**
   * Hand review of a random sample of scanner flags, done after publication. A flag is one check failing on one
   * server, so a server can have several. Labels and sample are pinned at `url`; that repository's
   * `python benchmarks/mcp-top-100/precision.py` reproduces the table. The first check is the page's headline.
   */
  review: {
    noted: "2026-12-28",
    notedDisplay: "December 28, 2026",
    url: "https://github.com/michaelcgood/raivana/blob/65e24a5b73829dc945e7f0713ea126dd72d7ceca/benchmarks/mcp-top-100/spotcheck-packets/REVIEW.md",
    publishedScanner: "1.2.0",
    reviewedScanner: "1.4.0",
    totalFlags: 317,
    sampled: 65,
    checks: [
      { name: "No externalized authorization", right: 8, wrong: 1, unclear: 1, accuracy: "89%", ci: "56–98%" },
      { name: "Lethal trifecta", right: 17, wrong: 7, unclear: 1, accuracy: "71%", ci: "51–85%" },
      { name: "Remote authentication", right: 8, wrong: 1, unclear: 1, accuracy: "89%", ci: "56–98%" },
      { name: "Long-lived credentials", right: 8, wrong: 2, unclear: 0, accuracy: "80%", ci: "49–94%" },
      { name: "Over-broad access", right: 8, wrong: 2, unclear: 0, accuracy: "80%", ci: "49–94%" },
    ],
  },
  disclosure:
    "The author co-authors Raivana (Apache-2.0), the open-source toolkit the scanner and starter packs are built with. Repositories named in the report illustrate patterns; none is ranked or singled out.",
  keywords: [
    "MCP security",
    "Model Context Protocol",
    "MCP server audit",
    "AI agent authorization",
    "lethal trifecta",
    "non-human identity",
    "OpenID AuthZEN",
    "policy as code",
    "OPA Rego",
    "Cedar",
    "OWASP Agentic Top 10",
  ],
};

/** 2019 blog post, republished at its original URL with its original date. */
export const devsecops = {
  path: "/devsecops-authorization/",
  contentFile: "devsecops-authorization.md",
  title: "DevSecOps for Authorization",
  date: "2019-01-13",
  dateDisplay: "January 13, 2019",
  republished: "2026-12-26",
  republishedDisplay: "December 26, 2026",
  archiveUrl:
    "https://web.archive.org/web/20190821080456/https://michaelcgood.com/devsecops-authorization/",
  metaDescription:
    "Michael Good's 2019 article on treating authorization policies as code: externalized access control, version-controlled policy and automated policy tests.",
  abstract:
    "Argues for treating authorization policies as code: access control externalized from applications, policies kept in version control, and deployment and acceptance tests automated.",
};

/** Raivana work merged by other projects' maintainers. List merged pull requests only. */
export const upstream = [
  {
    project: "Open Policy Agent",
    detail: "Raivana added to the OPA ecosystem documentation.",
    date: "December 2026",
    url: "https://github.com/open-policy-agent/opa/pull/9769",
  },
  {
    project: "MegaLinter",
    detail: "Raivana plugin added to the plugins catalog.",
    date: "December 2026",
    url: "https://github.com/oxsecurity/megalinter/pull/9983",
  },
  {
    project: "Dify",
    detail: "Raivana Agent Strategy plugin accepted into the plugins repository.",
    date: "December 2026",
    url: "https://github.com/langgenius/dify-plugins/pull/4374",
  },
  {
    project: "Awesome Cybersecurity Agentic AI",
    detail: "Raivana added to the tools list.",
    date: "December 2026",
    url: "https://github.com/raphabot/awesome-cybersecurity-agentic-ai/pull/201",
  },
];

/**
 * Work proposed to open standards projects. A `status` or `body` may only claim what the linked record shows;
 * change "Proposed" to "Merged" or "Accepted" when a maintainer does that.
 */
export const contributions = [
  {
    id: "OpenID AuthZEN",
    name: "Test vectors for AI agent sessions",
    url: links.authzenVectors,
    linkLabel: "Read the AuthZEN discussion",
    status: "Independently reproduced",
    items: ["AuthZEN 1.0", "Session state across tool calls", "Timeouts and cancellations"],
    summary:
      "Authored test vectors for deciding an AI agent's next call from what its session has already done. Another developer ran them independently and matched the results.",
    body: "Authored request and response test vectors for an OpenID AuthZEN decision point that authorizes AI agent tool calls, including sequences where a call is refused because of what the session already did. Another developer replayed them independently and matched every expected response. Proposed for the AuthZEN repository in pull request #829.",
  },
  {
    id: "OWASP Agent Control Standard",
    name: "Session-aware test cases for agent control",
    url: links.owaspAcsProposal,
    linkLabel: "Read the proposal",
    status: "Proposed",
    items: ["Private data + untrusted input + external egress", "One attack case, three controls"],
    summary:
      "Proposed session-aware test cases for OWASP's Agent Control Standard, to stop AI agents leaking private data.",
    body: "Proposed four test cases that check whether an agent guard remembers what a session has already done: it must refuse an external send after the agent has read private data and untrusted content, and still allow the safe variants.",
  },
  {
    id: "OWASP NHI Top 10",
    name: "OWASP Non-Human Identities Top 10",
    url: links.owaspNhi,
    linkLabel: "OWASP project page",
    status: "Proposed",
    items: ["NHI1:2025 Improper Offboarding", "NHI2:2025 Secret Leakage"],
    summary:
      "Author of policy-as-code proposals for the OWASP Non-Human Identities Top 10.",
    body: "Author of policy-as-code proposals that turn Top 10 risks into enforceable Cedar and OPA/Rego controls, starting with NHI1:2025 (Improper Offboarding) and NHI2:2025 (Secret Leakage) in issue #48. Also proposed Raivana for the project's Detection Resources index in pull request #47.",
  },
  {
    id: "OWASP ASI",
    name: "OWASP Top 10 for Agentic Applications",
    url: links.owaspAgentic,
    linkLabel: "OWASP project page",
    status: "Article published",
    items: [
      "ASI02: Tool Misuse and Exploitation",
      "ASI03: Identity and Privilege Abuse",
    ],
    summary:
      "Author of deterministic tool-call authorization patterns for ASI02 and ASI03.",
    body: "Authored deterministic Model Context Protocol (MCP) tool-call authorization patterns addressing ASI02 (Tool Misuse and Exploitation) and ASI03 (Identity and Privilege Abuse), published on this site and backed by Raivana's offline demo-trifecta reference implementation.",
  },
];

export const bios = {
  short:
    "Michael Good, CISSP, is Principal Architect at Vector Access Group and co-creator of Raivana, an open-source tool for deterministic authorization of AI agents and non-human identities. He brings 12+ years of federal and enterprise identity and access management experience, including serving as Senior IAM Architect at the Office of the U.S. Senate Sergeant at Arms, where he governed the identity lifecycle for 12,000+ personnel. He is co-inventor of U.S. Patent 10,606,957 B1, a contributor to the OASIS XACML Technical Committee, and the author of AI agent authorization proposals to OpenID AuthZEN and OWASP and of a technical comment to the NIST NCCoE Software and AI Agent Identity and Authorization project.",
  full: [
    "Michael Good, CISSP, is Principal Architect at Vector Access Group, where he designs authorization and governance for AI agents, non-human identities and regulated enterprises. He has spent more than twelve years in federal and enterprise identity and access management and has held the CISSP certification since 2016. As Senior IAM Architect at the Office of the U.S. Senate Sergeant at Arms, he governed the identity lifecycle for more than 12,000 personnel and led a migration of more than 15,000 identities across SailPoint, Okta, Entra ID and PKI. Before that he worked as a zero-trust and attribute-based access control solutions architect on federal, DoD and Intelligence Community programs with Axiomatics, NTT Data Federal and the IRS.",
    "Michael is co-inventor of U.S. Patent 10,606,957 B1, a method for translating natural-language policy into logical access control policy, and co-creator of Raivana, an open-source tool that compiles reviewed plain-English policy to NGAC, XACML, Cedar and Rego and guards AI agent tool calls over the Model Context Protocol. He contributes to the OASIS XACML Technical Committee, has advisory experience on NIST SP 800-162, and is the author of a technical comment to the NIST NCCoE Software and AI Agent Identity and Authorization project. His proposals to open standards include AI agent session test vectors for OpenID AuthZEN, which another developer independently reproduced, session-aware test cases for the OWASP Agent Control Standard, and policy-as-code controls for the OWASP Non-Human Identities Top 10. He speaks on why LLMs cannot police LLMs, and on making agent authorization deterministic, auditable and verifiable.",
  ],
};

export const talks = [
  {
    slug: "llms-cant-police-llms",
    title:
      "Why LLMs Can't Police LLMs: Deterministic Per-Call Authorization for Autonomous AI Agents",
    format: "Keynote or 40-minute session",
    audience: "CISOs, IAM and security architects, AI platform teams",
    abstract:
      "Guardrail models and system prompts are probabilistic. Authorization cannot be. This session shows why an LLM judging another LLM's actions is not an access control, and what to build instead: a policy enforcement point at every tool call, evaluating attribute-based policy over the agent's identity, its sponsoring principal, the target resource and session context. Drawing on federal zero-trust and ABAC practice (NIST SP 800-162, NGAC) and a technical comment submitted to the NIST NCCoE agent identity project, it covers why OAuth scopes cannot express \"forbidden because of what this session already did\", why effective authority must be the intersection along a delegation chain rather than the union, and how decisions become replayable evidence.",
    takeaways: [
      "Where probabilistic guardrails end and deterministic authorization must begin",
      "A per-call request model: agent, sponsor, resource and session context",
      "Delegation-chain intersection and how to log decisions as audit evidence",
    ],
  },
  {
    slug: "lethal-trifecta-mcp",
    title:
      "Securing the \"Lethal Trifecta\": Runtime Session Taint & Policy-as-Code for MCP Servers",
    format: "40-minute session with live demo",
    audience: "AppSec, platform and detection engineers; MCP server builders",
    abstract:
      "An agent that has read private data, ingested untrusted content and holds a tool that can send data externally is one prompt injection away from exfiltration, and each capability is legitimate on its own. This session demonstrates session-taint tracking at the Model Context Protocol boundary: tools profiled once, private-data and untrusted-input attributes set when those tools actually run, destinations classified against an allowlist, unknown tools denied. With the open-source Raivana demo-trifecta, the same scripted agent leaks customer records when unguarded and is stopped by a single rule under the guard, while its legitimate calls proceed. It closes with how the same policy compiles to XACML, Cedar and Rego, and where NGAC obligations fit.",
    takeaways: [
      "Why static scopes cannot forbid the trifecta combination",
      "Implementing deterministic session taint at the MCP tool-call boundary",
      "Replaying a denied call with stock engines as audit evidence",
    ],
  },
  {
    slug: "governing-nhi-at-scale",
    title:
      "Governing Non-Human Identities at Scale: Mapping OWASP NHI & Agentic Top 10 to Verifiable Cedar and Rego",
    format: "40-minute session or 2-hour workshop",
    audience: "IAM program owners, GRC, cloud security and platform teams",
    abstract:
      "Service accounts, API keys, CI tokens and AI agents now outnumber people in most enterprises, and most of them have no owner. This session turns the OWASP Non-Human Identities Top 10 and the OWASP Top 10 for Agentic Applications into enforceable, testable controls: a read-only NHI inventory across AWS IAM, GitHub, Okta, Entra ID and local MCP configurations; remediation guardrails for risks such as improper offboarding (NHI1) and secret leakage (NHI2); and tool-call authorization patterns for tool misuse (ASI02) and identity and privilege abuse (ASI03). Policies are written once, statically analyzed for conflicts with witness requests, and differentially verified across Cedar and OPA so the engines cannot silently disagree.",
    takeaways: [
      "Building an NHI inventory that feeds an attribute model",
      "Mapping OWASP NHI and Agentic Top 10 risks to Cedar and Rego guardrails",
      "Static conflict analysis and cross-engine verification in CI",
    ],
  },
];

/** Formats offered. Name an event here only once a talk there is confirmed. */
export const speakingVenues = [
  "Conference keynotes and sessions",
  "Workshops",
  "Panels",
  "Podcasts",
];

export const boardPillars = [
  {
    title: "AI Agent & Autonomous System Risk Governance",
    body: "Board-level framing of agentic AI risk: what agents can do, on whose authority, and how decisions are evidenced. Oversight questions that separate deterministic controls from probabilistic guardrails.",
  },
  {
    title: "Zero-Trust & Enterprise IAM Architecture",
    body: "Twelve-plus years architecting identity lifecycle, ABAC and zero-trust programs, from a 15,000+ identity migration across SailPoint, Okta, Entra ID and PKI to federal policy-as-code.",
  },
  {
    title: "Federal & Regulated Market Readiness",
    body: "Practical experience across legislative-branch, DoD, Intelligence Community and IRS environments: how buyers in regulated markets evaluate identity, authorization and auditability.",
  },
  {
    title: "Commercializing Patented Security IP",
    body: "Co-inventor of U.S. Patent 10,606,957 B1 and co-creator of an open-source reference implementation; perspective on turning security research and IP into products, standards contributions and credibility.",
  },
];

export const speakingFaq = [
  {
    q: "What topics does Michael Good speak on?",
    a: "Deterministic authorization for AI agents, securing Model Context Protocol (MCP) servers against the lethal trifecta of private data, untrusted input and external tools, non-human identity governance, policy-as-code with NGAC, XACML, Cedar and OPA/Rego, and mapping the OWASP NHI and Agentic Top 10 to enforceable controls.",
  },
  {
    q: "What formats are available?",
    a: "Keynotes, 40-minute conference sessions with live demos, panels, hands-on workshops of up to two hours, and podcast interviews.",
  },
  {
    q: "How do I book Michael Good to speak?",
    a: `Email ${"michael@vectoraccessgroup.com"} with the event name, date, location or format, expected audience and the session you are interested in.`,
  },
  {
    q: "Is there a short bio and headshot for programs?",
    a: "Yes. A three-sentence short bio and a two-paragraph full bio are on the speaking page with one-click copy buttons. A high-resolution headshot can be downloaded from the same page.",
  },
];

export const advisoryFaq = [
  {
    q: "What kind of board and advisory roles does Michael Good take on?",
    a: "Board, advisory board and technical advisor roles, in a personal capacity, with startups, growth-stage companies and enterprises working on AI agent security, identity, authorization and regulated-market products.",
  },
  {
    q: "How is advisory work different from Vector Access Group engagements?",
    a: "Board and advisory roles are held in Michael Good's personal capacity and focus on governance, strategy and oversight. Hands-on enterprise architecture audits, assessments and retainers are delivered through Vector Access Group.",
  },
  {
    q: "Who typically engages Michael Good as an advisor?",
    a: "VC and PE operating partners conducting technical diligence, founders building identity, AI security or agent infrastructure products, and enterprise boards that need technical oversight of AI agent and identity risk.",
  },
  {
    q: "How do I start a conversation about a board or advisory seat?",
    a: "Email michael@vectoraccessgroup.com with the company, stage, the role you have in mind and the problem you want help with.",
  },
];

export const nav = [
  { href: "/research/", label: "Research" },
  { href: "/speaking/", label: "Speaking" },
  { href: "/advisory/", label: "Advisory" },
];
