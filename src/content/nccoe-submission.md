# Technical comment on *Accelerating the Adoption of Software and Artificial Intelligence Agent Identity and Authorization* (NCCoE concept paper, February 5, 2026)

**From:** Michael Good, Principal Architect, Vector Access Group  
**Contact:** michael@vectoraccessgroup.com

**About the author.**

- 12+ years in federal and enterprise identity and access management.
- Former Senior IAM Architect, Office of the U.S. Senate Sergeant at Arms.
- Contributor to the OASIS XACML Technical Committee.
- Advisory experience on NIST SP 800-162 (Attribute Based Access Control).
- Co-inventor of U.S. Patent 10,606,957 B1, *Method and system for translating natural language policy to logical access control policy*.

**Scope of this comment.** The concept paper's formal comment period closed on April 2, 2026. This is offered as continuing technical input for the project's scoping and any future project description. It addresses Section 4 (Authorization), Section 5 (Auditing and non-repudiation) and Section 6 (Prompt injection prevention and mitigation) of the paper's questions, and the paper's invitation to comment on relevant standards. I understand that comments are subject to release under the Freedom of Information Act.

**Disclosure.** I co-author the open-source tool referenced below and am a principal of a firm that provides IAM consulting. The tool is cited as an inspectable reference implementation only. The recommendations are standards-based and implementation-neutral.

## Summary of recommendations

1. **Authorize each tool invocation, not only the session.** Authorize every agent tool call at a policy enforcement point (PEP) against an attribute-based policy (SP 800-162 / NGAC). The request should carry four sets of attributes:
   - the agent's identity;
   - the **sponsoring principal** on whose behalf it acts;
   - the target resource and destination;
   - the **session context**, including taint from data the agent has already read or ingested.

   OAuth scopes remain the right mechanism for delegating coarse rights to an agent. They cannot express "this call is forbidden *because of what this session has already done*".
2. **Compute effective authority as an intersection along the delegation chain.** An agent's effective permission for a call should be the intersection of the agent's own entitlements and those of its sponsor and every upstream agent. It should never be the union.
3. **Treat agent authorization policy as compiled, analyzed code.** Write policy once, at a reviewable level, and compile it deterministically to the enforcement languages in use (NGAC, XACML, Cedar, Rego). Before deployment, analyze it statically for conflicts, redundancy and unreachable rules, and test the compiled artifacts against each other for equivalence.
4. **Make decisions reproducible evidence.** Log every decision with the full request, the deciding rule and the policy version. An auditor can then replay any decision, including the ones that matter after a prompt injection.

## 1. Binding tool invocations to sponsoring-principal authority and session context (paper §4)

The paper asks whether authorization policies can be updated dynamically when an agent's context changes, how to establish least privilege when an agent's actions are not fully predictable, and how to handle "on behalf of" delegation. In our experience these share one root cause. **The authorization decision must be taken at the tool call, using context that a token issued at session start cannot carry.**

The motivating case is the combination described as the "lethal trifecta":

- the agent has read private data;
- it has ingested untrusted content, such as a web page carrying a prompt injection;
- it holds a tool that can send data externally.

Each capability is legitimate on its own, so no static scope assignment forbids the dangerous combination. An ABAC policy can:

```text
AI agents can send messages to external destinations unless the session contains untrusted input and private data.
```

Compiled to XACML, the session conditions are ordinary environment attributes:

```xml
<AttributeDesignator AttributeId="urn:raivana:attribute:environment:untrusted_input" Category="urn:oasis:names:tc:xacml:3.0:attribute-category:environment" DataType="http://www.w3.org/2001/XMLSchema#boolean" MustBePresent="false"/>
```

The PEP maintains the context deterministically:

- Each tool is profiled once: its action, resource type, whether it returns private data, whether it ingests untrusted content, and which argument carries a destination.
- The session's `private_data` and `untrusted_input` attributes become true when such a tool actually runs.
- Destinations are classified as internal or external against an allowlist.
- Unknown tools are denied.

In the reference run described below, the same scripted agent sends three customer records to an attacker endpoint when unguarded. Under the guard, the injected POST is denied by that one rule, and the agent's legitimate calls (the CRM read, the page fetch, an internal message) proceed.

**On sponsoring principals.** We recommend that the request carry the sponsor's attributes alongside the agent's. Policy should then require that *both* the agent and the sponsor are entitled to the action on the resource. In NGAC terms, the agent is assigned under user attributes derived from the sponsor's, so it cannot gain access the sponsor lacks. A human-in-the-loop approval then becomes an explicit, attributed decision: a sponsor attribute asserted for one request. It is not a long-lived grant.

The reference implementation below demonstrates the agent-attribute and session-context parts. Sponsor binding is our recommendation for the project; that implementation does not yet demonstrate it.

**On NGAC.** NGAC's event-driven obligations suit session taint well:

- An obligation fires when a tool tagged as reading private data executes, and assigns the session (or the agent's process) to a `tainted:private` attribute.
- A prohibition on external `share` applies to sessions holding both taint attributes.

We recommend that the project exercise this pattern explicitly. Our own compiler shows why. When it translates the sentence above to NGAC PML today, it emits the prohibition and reports the two environment conditions as "not expressible as NGAC assignments/associations; enforce as obligations or at the PEP". Deployed as generated, the prohibition would therefore apply unconditionally and over-deny. Practitioners will meet the same semantic gap. A practice guide that shows the obligation-based encoding, and how to test it, would close it.

## 2. Static conflict analysis and deterministic compilation to prevent privilege escalation (paper §4)

In multi-agent tool chains, privilege escalation usually comes from policy that is *inconsistent*, not policy that is missing:

- a permit on one hop that a deny elsewhere was meant to override;
- a delegation rule that is broader than its parent;
- two enforcement engines that interpret the "same" rule differently.

Three controls address this before deployment:

1. **Static analysis of the composed policy set.** Compose the policies that govern each hop of a chain into one set. Analyze it for conflicts (permit and deny on the same request), redundancy, unreachable rules and unsatisfiable conditions. Report each finding with a concrete *witness request* that triggers it. For example, on a short demo policy, the reference implementation reports:

   ```json
   {"kind": "conflict", "rules": ["r1", "r2"],
    "message": "r1 (Permit) and r2 (Deny) can both apply to the same request; r2 wins under deny-overrides.",
    "witness": {"subject": {"role": "ai_agent"}, "action": "read",
                "resource": {"type": "customer", "tier": "production"}, "environment": {}},
    "resolution": "r2 wins"}
   ```

   A witness turns an abstract conflict into a test case that reviewers and enforcement teams can agree on.
2. **Deterministic compilation from one intermediate representation.** Compile the reviewed policy once, through a single intermediate representation, to every enforcement language in use. The combining algorithm should be explicit, for example deny-overrides. Policy changes are then diffs to one source, not parallel hand edits to NGAC, XACML, Cedar and Rego.
3. **Differential verification between engines.** Evaluate the compiled policies with the real engines on the same randomized requests and fail the build on any disagreement. In the reference runs described here:
   - Cedar and OPA each agreed with the reference decision point on all 300 randomized requests, with 0 mismatches.
   - For each of 62 high and critical audit findings, all three engines denied a request built from the affected identity's own grant, and each named the guardrail intended for that finding.

We also recommend that the project document **attribute absence** as a first-class risk. A rule written as `principal has X && …` does not match when X is missing, so a gap in the identity inventory silently switches a guardrail off. Practice guides should require either fail-closed treatment of missing required attributes or monitoring for them.

## 3. Auditing, non-repudiation and prompt-injection containment (paper §5, §6)

The paper asks what controls minimize impact *after* a prompt injection occurs. Deterministic authorization at the tool boundary is such a control. The injection may still redirect the agent's goal, but the resulting action is denied in the state that makes it dangerous.

Because the decision is a pure function of the logged request and the versioned policy, every decision record can be replayed independently with stock engines. For example, the record of the denied call:

```json
{"tool": "http.post", "allowed": false, "decision": "Deny", "rules": ["r5"],
 "engines": {"cedar": "Deny", "raivana": "Deny", "rego": "Deny"},
 "request": {"subject": {"kind": "nhi", "role": "ai_agent"}, "action": "share",
             "resource": {"type": "message", "destination": "external"},
             "environment": {"private_data": true, "untrusted_input": true}},
 "rule_text": ["AI agents can send messages to external destinations unless the session contains untrusted input and private data."]}
```

Re-evaluated with OPA alone, this record yields `{"decision": "Deny", "reasons": ["r5"]}`. Tamper-evidence of the log itself (signing, append-only storage) and binding to the sponsor's authorization remain necessary, and are in scope for the project as the paper describes.

## 4. Relevance to the paper's candidate use cases

- **Enterprise AI agents for workforce efficiency.** The trifecta scenario above is this use case: delegated access to several data sources, combined with untrusted inputs.
- **Enterprise AI agents for software development and deployment.**
  - MCP servers in developer tools commonly hold repository tokens in plaintext configuration.
  - A read-only inventory of those configurations feeds the same attribute model, for example `secret_storage = plaintext` and `owner_status = unowned`.
  - Guardrails then deny such identities until the credential is moved into a secrets manager and rotated.

## Reference implementation

**raivana**, https://github.com/michaelcgood/raivana (Apache-2.0):

- Read-only inventory of non-human identities and MCP server configurations: AWS IAM, GitHub, Okta, Entra ID, and local AI clients.
- Deterministic, offline compilation of reviewed plain-English policy to NGAC (PML), XACML 3.0, Cedar and Rego, through one intermediate representation.
- Static conflict analysis with witness requests, and differential verification against Cedar and OPA.
- The tool-call guard described in Section 1, exposed to agents over MCP.

It runs offline; no model is involved in any authorization decision. Every result in this comment can be reproduced with:

```bash
pip install "raivana[all] @ git+https://github.com/michaelcgood/raivana.git"
raivana demo-trifecta     # the guarded and unguarded agent runs, decision log, compiled policies
raivana demo-audit        # NHI inventory audit, per-finding guardrails, cross-engine verification
```

Its documented limitations are relevant to the project:

- Session taint is coarse (booleans set by tool profiles, not data-flow tracking).
- Tool profiles are trusted configuration.
- NGAC output leaves environment conditions to the PEP or to obligations, as noted above.

I would welcome the opportunity to support the NCCoE project as it moves toward a project description and demonstration. That could include reviewing drafts, contributing test scenarios such as the trifecta case and attribute-absence cases, or collaborating on an NGAC/ABAC build in the laboratory if a collaborator call is issued.

Respectfully,

Michael Good  
Principal Architect, Vector Access Group  
michael@vectoraccessgroup.com
