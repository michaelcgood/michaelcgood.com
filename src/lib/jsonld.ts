import {
  SITE_URL,
  person,
  sameAs,
  patent,
  nccoe,
  guardrails,
  mcpStudy,
  devsecops,
  standards,
  HEADSHOT,
} from "@/content/site";
import { mcpStudyData } from "@/lib/mcpStudy";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const ORG_ID = `${person.org.url}/#organization`;

export function personLd() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: person.name,
    url: `${SITE_URL}/`,
    email: `mailto:${person.email}`,
    jobTitle: person.jobTitle,
    description: person.summary,
    ...(HEADSHOT.isPlaceholder ? {} : { image: `${SITE_URL}${HEADSHOT.src}` }),
    worksFor: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: person.org.name,
      url: person.org.url,
    },
    sameAs,
    knowsAbout: [
      "Identity and access management",
      "AI agent authorization",
      "Non-human identity governance",
      "Attribute-based access control (ABAC)",
      "Next Generation Access Control (NGAC)",
      "XACML",
      "Cedar",
      "Open Policy Agent (OPA) / Rego",
      "Model Context Protocol (MCP) security",
      "Zero trust architecture",
      "Policy as code",
    ],
    memberOf: standards
      .filter((s) => s.id === "OASIS XACML TC")
      .map((s) => ({ "@type": "Organization", name: s.name })),
    subjectOf: [
      {
        "@type": "CreativeWork",
        name: `${patent.number}: ${patent.title}`,
        url: patent.url,
      },
    ],
  };
}

export function websiteLd() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: person.name,
    description: person.tagline,
    inLanguage: "en-US",
    publisher: { "@id": PERSON_ID },
    about: { "@id": PERSON_ID },
  };
}

export function techArticleLd() {
  const url = `${SITE_URL}${nccoe.path}`;
  return {
    "@type": "TechArticle",
    "@id": `${url}#article`,
    headline: nccoe.shortTitle,
    name: nccoe.title,
    alternativeHeadline: nccoe.title,
    description: nccoe.abstract,
    abstract: nccoe.abstract,
    url,
    mainEntityOfPage: url,
    datePublished: nccoe.date,
    dateModified: nccoe.date,
    inLanguage: "en-US",
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    keywords: nccoe.keywords.join(", "),
    about: [
      { "@type": "Thing", name: "AI agent identity and authorization" },
      { "@type": "Thing", name: "Attribute-based access control" },
    ],
    citation: [
      nccoe.conceptPaper,
      "NIST SP 800-162, Guide to Attribute Based Access Control (ABAC) Definition and Considerations",
    ],
    encoding: {
      "@type": "MediaObject",
      encodingFormat: "text/markdown",
      contentUrl: `${SITE_URL}/research/nist-nccoe-agent-identity.md`,
    },
  };
}

export function guardrailsArticleLd() {
  const url = `${SITE_URL}${guardrails.path}`;
  return {
    "@type": "TechArticle",
    "@id": `${url}#article`,
    headline: guardrails.shortTitle,
    name: guardrails.title,
    alternativeHeadline: guardrails.subtitle,
    description: guardrails.abstract,
    abstract: guardrails.abstract,
    url,
    mainEntityOfPage: url,
    datePublished: guardrails.date,
    dateModified: guardrails.date,
    inLanguage: "en-US",
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    keywords: guardrails.keywords.join(", "),
    about: [
      { "@type": "Thing", name: "Model Context Protocol (MCP) security" },
      { "@type": "Thing", name: "AI agent authorization" },
      { "@type": "Thing", name: "Prompt injection" },
    ],
    citation: guardrails.citations,
    encoding: {
      "@type": "MediaObject",
      encodingFormat: "text/markdown",
      contentUrl: `${SITE_URL}${guardrails.mdPath}`,
    },
  };
}

export function mcpStudyArticleLd() {
  const url = `${SITE_URL}${mcpStudy.path}`;
  const study = mcpStudyData();
  return {
    "@type": ["TechArticle", "Report"],
    "@id": `${url}#article`,
    headline: mcpStudy.title,
    name: `${mcpStudy.title}: ${study.subtitle}`,
    alternativeHeadline: study.subtitle,
    description: study.abstract,
    abstract: study.abstract,
    url,
    mainEntityOfPage: url,
    datePublished: mcpStudy.date,
    dateModified: mcpStudy.review.noted,
    correction: {
      "@type": "CorrectionComment",
      url: `${url}#correction`,
      datePublished: mcpStudy.review.noted,
      text: `Human review of ${mcpStudy.review.sampled} randomly sampled flags from scanner ${mcpStudy.review.reviewedScanner}: ${mcpStudy.review.held} held, ${mcpStudy.review.falsePositive} were false positives and ${mcpStudy.review.unclear} were unclear. The published counts are scanner flags, not confirmed findings.`,
    },
    inLanguage: "en-US",
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    keywords: mcpStudy.keywords.join(", "),
    about: [
      { "@type": "Thing", name: "Model Context Protocol (MCP) security" },
      { "@type": "Thing", name: "AI agent authorization" },
      { "@type": "Thing", name: "Non-human identity" },
    ],
    isBasedOn: {
      "@type": "Dataset",
      name: "MCP top-100 static audit benchmark",
      url: mcpStudy.benchmarkUrl,
      license: "https://www.apache.org/licenses/LICENSE-2.0",
      creator: { "@id": PERSON_ID },
    },
    encoding: [
      { "@type": "MediaObject", encodingFormat: "text/markdown", contentUrl: `${SITE_URL}${mcpStudy.mdPath}` },
      { "@type": "MediaObject", encodingFormat: "application/pdf", contentUrl: `${SITE_URL}${mcpStudy.pdfPath}` },
    ],
  };
}

export function devsecopsPostLd() {
  const url = `${SITE_URL}${devsecops.path}`;
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: devsecops.title,
    description: devsecops.abstract,
    url,
    mainEntityOfPage: url,
    datePublished: devsecops.date,
    dateModified: devsecops.republished,
    inLanguage: "en-US",
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${SITE_URL}${t.path}`,
    })),
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
