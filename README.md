# ATLAS SANCTUM
### Open-Source Intelligence Infrastructure for Human Flourishing

**Rooted in Christ. Engineered with wisdom. Governed by truth. Directed toward human flourishing.**

Atlas Sanctum is an open-source technology initiative building intelligence infrastructure for ethical finance, humanitarian coordination, regenerative economics, and sustainable development.

We aim to connect real-world needs, scientific evidence, institutional resources, responsible decisions, and measurable outcomes through interoperable, transparent, and accountable systems.

Our founding conviction is simple:

> Intelligence becomes valuable when it helps people act wisely and serve faithfully.

> **Current codebase:** a Next.js application with Supabase-backed authentication, user-owned field and water-pilot records, and an organization/project-scoped institutional data model. The checked-in database migrations establish tenant boundaries, project places, versioned evidence, and versioned decisions with independent authorization. Organization and project creation plus assignment of existing organization members are wired to authenticated database controls. The draft decision-submission workflow creates an immutable first version with alternatives and exact project evidence citations in one authenticated database transaction. Project evidence intake, external invitations, action execution, and verified-outcome workflows remain in progress. See [Current Repository Implementation](#current-repository-implementation).

---

## Our Mission

To develop open, trustworthy digital infrastructure that helps communities and institutions understand reality, allocate resources responsibly, coordinate effective action, and regenerate the systems upon which life depends.

We envision a world where technology strengthens human dignity, financial systems enable productive opportunity, humanitarian resources reach people in need, and development initiatives can demonstrate their actual impact.

## The Vision

Atlas Sanctum is being developed around a central idea: **the decision should be the fundamental unit of accountable intelligence.**

Rather than building another isolated AI chatbot or dashboard, we aim to connect the complete journey from a real-world problem to a verified outcome.

```text
OBSERVE
   ↓
UNDERSTAND
   ↓
EVALUATE
   ↓
AUTHORIZE
   ↓
EXECUTE
   ↓
VERIFY
   ↓
LEARN
   ↺
```

Every consequential decision should be explainable, evidence-based, appropriately authorized, auditable, and open to correction.

## Core Systems

### 1. Atlas Regenerative Decision Engine

The intelligence layer connecting places, problems, evidence, opportunities, decisions, and outcomes.

- Place-based intelligence and geospatial analysis.
- Evidence synthesis and provenance tracking.
- Alternative evaluation and scenario analysis.
- Decision records and authorization workflows.
- Implementation monitoring and outcome verification.
- Continuous learning from observed results.

### 2. Atlas Ethical Finance

Infrastructure supporting transparent and accountable allocation of financial resources.

- Project and cooperative financing workflows.
- Funding commitments, budgets, and disbursement records.
- Responsible investment and impact analysis.
- Financial-service interoperability.
- Project-level outcome reporting.
- Fair-treatment and accountability safeguards.

### 3. Atlas Humanitarian Network

Technology for improving coordination between humanitarian organizations, local service providers, funders, and affected communities.

- Needs assessment and resource mapping.
- Service coordination and referrals.
- Delivery and procurement tracking.
- Emergency-response situational awareness.
- Community feedback and grievance mechanisms.
- Privacy-conscious reporting and accountability.

### 4. Atlas Regenerative Economy

Intelligence systems supporting ecological restoration, agricultural resilience, and sustainable livelihoods.

- Geospatial and environmental intelligence.
- Agricultural evidence graphs.
- Climate and infrastructure risk analysis.
- Land, water, and ecosystem monitoring.
- Restoration-project evaluation.
- Evidence-based environmental and social reporting.

### 5. Atlas Sustainable Development Intelligence

A shared intelligence layer for development institutions, researchers, enterprises, public-interest organizations, and communities.

- Development observatories.
- Infrastructure and service-gap analysis.
- Evidence-based project prioritization.
- Resource and intervention mapping.
- Program monitoring and evaluation.
- Institutional coordination and research.

---

## Architecture Principles

Atlas Sanctum follows a modular, interoperable architecture designed to connect established technologies rather than unnecessarily recreate them.

| Layer | Responsibility |
|---|---|
| Data and evidence | Collect, validate, contextualize, and trace information. |
| Geospatial intelligence | Connect evidence to locations, ecosystems, infrastructure, and communities. |
| Decision intelligence | Evaluate alternatives, uncertainty, risks, and expected outcomes. |
| Governance and authorization | Define permissions, approvals, accountability, and appeal mechanisms. |
| Execution and coordination | Connect approved decisions to funding, services, and responsible parties. |
| Verification and learning | Compare commitments with delivery and evaluate actual outcomes. |
| Interfaces and APIs | Enable accessible interaction and interoperability across systems. |

### Potential Technology Foundations

We evaluate established open-source technologies according to their maturity, security, licensing, maintainability, interoperability, and suitability for each deployment.

| Domain | Technologies to evaluate |
|---|---|
| Core banking | Apache Fineract |
| Payment interoperability | Mojaloop |
| Humanitarian data collection | KoboToolbox |
| Workflow integration | OpenFn |
| Health information systems | DHIS2 |
| Geospatial databases | PostgreSQL, PostGIS |
| AI and scientific computing | Python, PyTorch, scikit-learn |
| Web applications | TypeScript, React |
| Infrastructure | Docker, automated testing, observability |

These are potential integrations, not claims that every component is already implemented or deployed.

The architecture prioritizes open standards, secure APIs, data portability, modularity, offline-capable workflows, and affordable operation in low-connectivity environments.

## AI and Decision Intelligence

Atlas may use specialized AI agents to support bounded analytical tasks.

| Agent | Responsibility |
|---|---|
| Oracle | Research, evidence synthesis, and source evaluation. |
| Gaia | Environmental intelligence and Earth systems analysis. |
| Solomon | Decision analysis, alternatives, and trade-offs. |
| Aegis | Security, privacy, risk, and assurance. |
| Athena | Strategy, systems thinking, and institutional learning. |
| Leonardo | Engineering, experimentation, and technical design. |
| Builder | Implementation planning, integration, and delivery. |

These roles describe the proposed agent architecture. They do not imply that all agents are currently implemented.

AI outputs must preserve evidence provenance, disclose uncertainty, and remain subject to appropriate human review. Agents must not independently authorize consequential financial, humanitarian, or other high-impact actions.

## Christian Foundation

Atlas Sanctum is rooted in Christian principles that shape its approach to technology and institutional stewardship.

- **Human dignity — Genesis 1:27:** People are never merely data points or optimization targets.
- **Love of neighbour — Matthew 22:39:** Technology should respond to real human needs.
- **Stewardship — Genesis 2:15:** Resources and creation require responsible care.
- **Justice and truth — Micah 6:8:** Decisions should be transparent, fair, and accountable.
- **Faith expressed through service — James 2:17:** Intentions must be connected to tangible action.

Our Christian foundation informs our institutional values without making access to public-interest services conditional on religious identity.

## Principles of Responsible Engineering

1. **Evidence before assertion.** Distinguish verified facts, assumptions, estimates, and hypotheses.
2. **Human dignity before optimization.** Protect agency, privacy, and fair treatment.
3. **Authorization before action.** Consequential decisions require appropriate authority.
4. **Verification before impact claims.** Measure outcomes and disclose limitations.
5. **Open standards before avoidable lock-in.** Enable interoperability and data portability.
6. **Security by design.** Apply least privilege, secure defaults, and appropriate audit controls.
7. **Privacy by design.** Minimize personal data collection and exposure.
8. **Scientific integrity.** Document methodology, uncertainty, and reproducibility.
9. **Sustainable economics.** Build operational models capable of supporting long-term maintenance.
10. **Accountable stewardship.** Make governance, conflicts of interest, and responsibilities explicit.

## Initial Deployment Direction

Our initial development direction is to validate the Atlas Regenerative Decision Engine through a focused development challenge in Kenya.

Potential applications include:

- Water-access reliability.
- Agricultural and climate resilience.
- Community-development project accountability.
- Local infrastructure intelligence.

The first pilot should be selected with participating communities and institutions, based on a clearly defined problem, appropriate data access, a credible implementation pathway, and measurable outcomes.

The objective is to demonstrate a working evidence-to-action cycle before expanding into a broader platform.

## Current Repository Implementation

> **Status:** This repository contains a Next.js web application. It does not contain the separate Fastify/SQLite prototype described in earlier versions of this section. The runtime instructions, demo credentials, and capabilities below have been aligned to the checked-in source tree.

### Application stack

| Layer | Implementation in the repository |
|---|---|
| Web framework | Next.js 16.4.3 App Router |
| UI runtime | React 19 |
| Language | TypeScript 5.7.3 |
| Styling | Tailwind CSS 4 |
| Authentication/data client | Supabase JS and `@supabase/ssr` |
| Payments integration | Stripe package is present; live payment configuration is environment-dependent |
| Package manager | pnpm 12.3.4 |
| CI runtime target | Node.js 22 |

The package manifest and lockfile are the source of truth for dependency installation. The repository does not contain the previously documented `server/src/schema.sql`, SQLite seed script, Fastify API, Vite application, or demo-account password set.

### What is present in the source tree

- Public institutional, research, solutions, governance, and pilot pages.
- Auth, onboarding, overview, workspace, project, record, execution, coordination, and verification interfaces.
- Supabase server/client setup using authenticated request cookies and server-side user verification.
- API routes for organization setup, project creation, assignment of existing organization members, onboarding, personal field records, water-pilot operations, inquiries, newsletters, and donation checkout.
- Database migrations for organizations, organization memberships, projects, project memberships, project places, evidence items and immutable evidence versions, decisions, immutable decision versions, alternatives, exact evidence citations, append-only approvals, and audit events.
- RLS policies and tenant-consistent composite foreign keys for the organization/project-scoped records; authenticated clients have explicit read/insert grants, while decision history and approval records have no direct update/delete grants.
- A project directory, project creation form, project-team roster, and read-only decision register. These screens use the authenticated Supabase server client and rely on database RLS for record visibility and mutation authority.
- Organization creation uses the existing owner-bootstrap RPC. Project creation uses the existing security-invoker RPC and database triggers to create the project, creator’s active manager membership, and audit entries atomically.
- Organization owners/admins can assign an existing active organization member to a project. The functional role is read from the member’s persisted workspace profile; the UI cannot assign it. Outside email invitations and reactivation of an existing inactive membership are not enabled.
- SQL authorization suites for tenant isolation, evidence registry, and decision register, plus Node unit tests for organization/project/member input and workspace authorization rules.
- A read-only SQL reconnaissance script for inspecting the intended Supabase database without changing it.

The presence of schema and application interfaces does not establish that a live institution is using Atlas or that an operational outcome has been achieved.

### Current workspace and tenant status — 11 December 2026

- The connected Supabase project named **Atlas Sanctum Development** currently reports `INACTIVE`. Its database cannot be introspected or used for migration execution, SQL integration tests, or advisor checks while it remains paused.
- Earlier repository text described this database as active and its schema as inspected. Those statements are stale and must not be used as evidence of current database state.
- The repository contains 18 checked-in Supabase migrations. The deployed migration history, schema, RLS policies, grants, functions, triggers, extensions, and advisor findings have **not** been reconciled against the inactive project during this assurance pass.
- The workspace onboarding flow currently stores a user-selected functional-role label in `workspace_profiles.role`. Existing project-creation and member-assignment paths read that profile value when setting `project_memberships.functional_role`. This is a P0 authority-model finding: a user-selected profile value must not be treated as institutionally assigned capability.
- A safe role-authority correction requires a versioned schema migration, API and directory changes, admin-controlled assignment, legacy-role handling, and SQL authorization tests. Do not deploy a partial UI-only change or apply a migration to an unverified database.
- Repository SQL suites exist for tenant isolation, evidence, decisions, project membership, and project evidence intake. The standard GitHub Actions workflow currently runs Node unit tests; it does not yet provision a disposable Supabase database or execute those SQL suites.
- The independent evidence-review workflow remains in draft pull request [#38](https://github.com/ObiwanKenobee/atlas-sanctum-ym/pull/38). Keep it separate from release-hardening changes until its CI and independent review gates pass.
- No institutional owner, external partner approval, real field dataset, verified service outcome, or measured pilot impact is established by this repository state. Synthetic fixtures and demonstration content are not operational evidence.

The institutional access model must be enforced by PostgreSQL RLS, constraints, and server-side authorization—not by hiding interface controls. A successful UI query is not a substitute for database authorization tests.

### Run the web application locally

Use Node.js 22 to match the checked-in CI workflow. From the repository root:

```bash
corepack enable
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

Useful validation commands:

```bash
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
```

The commands are defined in `package.json`. The test script uses Node's built-in test runner. A successful local command is not a substitute for the currently unavailable GitHub Actions validation.

### Required environment

The Supabase server client reads:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Set the values for a development Supabase project in an untracked local environment file. Configure additional integration credentials only when testing the corresponding feature. Never commit secret keys, service-role credentials, production tokens, or real user data.

The connected Atlas Sanctum development project currently reports `INACTIVE`. Restore it through the Supabase control plane before database inspection or testing, then reconcile its migration history, policies, grants, functions, triggers, extensions, and data classification against the checked-in migrations. Treat it as development-only. Never run migrations against production or copy production credentials or real user data into local development.

### Testing and delivery status

The package scripts define `pnpm typecheck`, `pnpm test`, and `pnpm build`. The release-hardening branch removes Next.js' `typescript.ignoreBuildErrors` bypass and adds the production build to the pull-request CI gate; the new gate must pass before this change is considered validated.

The SQL suites under `supabase/tests/` are checked-in database authorization tests. They have not been run as part of this assurance pass because the connected development database reports `INACTIVE`, and the current CI workflow does not provision a disposable Supabase/PostgreSQL test environment. Do not describe these suites as currently passing until they have been executed against a known, isolated database after migration-history reconciliation.

The release remains **NO-GO** until:
1. Pull-request CI passes frozen dependency installation, TypeScript typecheck, Node unit tests, and production build with TypeScript checks enforced.
2. The development database is restored and its live schema and migration history are reconciled with all checked-in migrations.
3. Functional-role authority is moved away from self-selected profile data and into institutionally assigned, project-scoped permissions with audit history.
4. All six SQL suites pass against a disposable development database, with RLS, tenant isolation, membership lifecycle, evidence review, decision authorization, and append-only behavior verified.
5. Draft pull request #38 receives a substantive independent review and passes the same CI gates.
6. One end-to-end pilot workflow has a named institutional owner, authorized real data, and a verifiable outcome.

No production schema migration, live deployment, real partner validation, or measured pilot outcome is claimed by this repository change.

## Roadmap

*The roadmap below describes institutional maturity. See Working Prototype for what the current code actually implements.*


### Phase 1 — Foundation
- Define the initial problem and intended users.
- Establish the data, governance, and security requirements.
- Evaluate reusable open-source components.
- Design the core evidence and decision-record models.

### Phase 2 — Prototype
- Implement a geospatial evidence interface.
- Build the decision-record and authorization workflow.
- Integrate selected data sources.
- Produce initial reporting and verification capabilities.

### Phase 3 — Pilot
- Work with an authorized institutional partner.
- Establish a baseline and success metrics.
- Test the system against a real operational workflow.
- Evaluate usability, security, reliability, and measured results.

### Phase 4 — Open Infrastructure
- Document reusable components and APIs.
- Publish appropriate code and technical standards.
- Incorporate community and institutional feedback.
- Expand to additional use cases only when justified by evidence.

*This roadmap represents intended work, not a claim that these milestones have been completed.*

## Economic Model

Atlas Sanctum aims to combine an open-source commons with sustainable institutional operations.

Potential funding mechanisms include:

- Implementation and integration contracts.
- Institutional subscriptions and managed deployments.
- Technical support, training, and research services.
- Grants and philanthropic support for public-interest infrastructure.
- Partnerships with organizations pursuing measurable development outcomes.

Open-source availability, appropriate data governance, and long-term maintainability should reinforce one another.

## Contributing

We welcome thoughtful collaboration across:

- Software engineering and distributed systems.
- Artificial intelligence and scientific computing.
- Geospatial intelligence and Earth observation.
- Ethical finance and financial inclusion.
- Humanitarian technology and public-interest infrastructure.
- Agricultural resilience and regenerative economics.
- Security, privacy, governance, and impact evaluation.

Before contributing, please open an issue to discuss the problem, intended users, evidence, proposed approach, and compatibility with the project's principles.

Contributions should prioritize working software, clear documentation, reproducibility, maintainability, and demonstrable usefulness.

## Long-Term Vision

We envision a network of interoperable, locally stewarded intelligence systems connecting community knowledge, scientific evidence, responsible capital, institutional capabilities, and measurable development outcomes.

The ambition is global. The method is disciplined experimentation. The foundation is stewardship. The standard is accountable service.

We do not claim to have solved these challenges. We are building, testing, learning, and collaborating toward practical solutions.

---

## Atlas Sanctum

**Technology. Stewardship. Human flourishing.**

*Observe reality. Understand deeply. Decide wisely. Act responsibly. Verify honestly. Regenerate faithfully.*

