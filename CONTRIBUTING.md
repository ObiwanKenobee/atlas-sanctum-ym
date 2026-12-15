# Contributing to Atlas Sanctum

First of all, thank you for your interest in contributing to **Atlas Sanctum**.

Atlas Sanctum is an open-source initiative building regenerative decision intelligence infrastructure for human flourishing.

We believe scientific knowledge, technological innovation, institutional intelligence and responsible stewardship can work together to address complex challenges facing humanity and the living world.

We welcome contributors who want to help make this ambition practical through thoughtful research, reliable engineering, responsible innovation and meaningful collaboration.

Every contribution matters, whether it is a line of code, a scientific paper, a documented methodology, a technical review, a research question or an improved architectural design.

Our ambition is global. Our method is disciplined experimentation. Our foundation is stewardship. Our standard is accountable service.

---

## 1. Ways to Contribute

Atlas Sanctum is interdisciplinary by design. You do not need to be a software engineer to contribute.

### Software Engineering and Infrastructure

Help build and maintain the technological foundations of Atlas Sanctum.

Areas of contribution include:

- Frontend and backend engineering.
- TypeScript, React and Next.js development.
- PostgreSQL and Supabase architecture.
- Database design, migrations and authorization.
- API development and system interoperability.
- Distributed systems and infrastructure engineering.
- Testing, reliability and observability.
- Security engineering and privacy-preserving architecture.
- Documentation and developer experience.

### Artificial Intelligence and Decision Intelligence

Help develop trustworthy intelligence systems that improve human decision-making.

Areas of contribution include:

- AI agent architectures.
- Evidence synthesis and information retrieval.
- Machine learning and scientific computing.
- Decision-support systems.
- Knowledge graphs and evidence provenance.
- Explainable and responsible AI.
- Uncertainty modelling and scenario analysis.
- Human-in-the-loop workflows.
- AI evaluation, validation and assurance.

### Geospatial Intelligence and Earth Systems

Help connect institutional decisions to real-world places, ecosystems and communities.

Areas of contribution include:

- Geographic information systems (GIS).
- Remote sensing and Earth observation.
- Satellite imagery analysis.
- Environmental monitoring.
- Water resource intelligence.
- Agricultural and climate resilience.
- Spatial databases and PostGIS.
- Ecosystem restoration and conservation.

### Economics, Finance and Development

Help develop responsible systems for resource allocation and sustainable economic participation.

Areas of contribution include:

- Ethical finance and financial inclusion.
- Regenerative economics.
- Development economics.
- Impact investment and financial accountability.
- Project financing and resource allocation.
- Agricultural finance.
- Humanitarian financing.
- Cooperative and community economic systems.

### Humanitarian Technology and Public-Interest Systems

Help translate technological capabilities into practical improvements in human wellbeing.

Areas of contribution include:

- Humanitarian coordination.
- Public infrastructure intelligence.
- Water and sanitation systems.
- Health and development information systems.
- Community needs assessment.
- Social protection and service delivery.
- Monitoring, evaluation and learning.
- Institutional interoperability.

### Research, Governance and Ethics

Help ensure that Atlas Sanctum develops on sound intellectual, scientific and ethical foundations.

Areas of contribution include:

- Scientific literature reviews.
- Research methodology.
- Systems thinking.
- Institutional governance.
- Data protection and privacy.
- AI governance.
- Technology policy.
- Human rights and digital inclusion.
- Ethical evaluation and accountability.

---

## 2. Before You Start

Before beginning substantial work, take time to understand the project.

1. Read the [README](README.md) to understand our mission, architecture and current implementation.
2. Review the [Code of Conduct](CODE_OF_CONDUCT.md).
3. Explore existing Issues and Discussions.
4. Identify the problem you intend to address.
5. Open a Discussion or Issue before undertaking substantial changes.

We encourage contributors to understand not only what they are building, but also why it matters, who it serves and what evidence supports the proposed approach.

### Discuss Before Building

For substantial changes, open a Discussion or Issue explaining:

- The problem or opportunity.
- The intended users and beneficiaries.
- Existing solutions and relevant research.
- The proposed technical or methodological approach.
- Expected benefits and possible risks.
- How success will be evaluated.

This helps prevent duplicated work, incompatible implementations and unnecessary complexity.

---

## 3. Development Environment

The current repository uses the following principal technologies:

| Layer | Technology |
|---|---|
| Web framework | Next.js 16 |
| UI | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Authentication | Supabase Auth |
| Database | PostgreSQL through Supabase |
| Package manager | pnpm 12 |
| Runtime target | Node.js 22 |

The package manifest and lockfile are the source of truth for dependencies.

### Prerequisites

Install:

- Node.js 22.
- Corepack.
- Git.
- pnpm 12.3.4 through the repository's package-manager configuration.
- Access to an appropriately configured Supabase development project when working on database-backed features.

### Clone the Repository

```bash
git clone https://github.com/ObiwanKenobee/atlas-sanctum-ym.git

cd atlas-sanctum-ym
```

### Install Dependencies

```bash
corepack enable

corepack pnpm install --frozen-lockfile
```

### Configure Environment Variables

The current application requires:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Create an untracked local environment file and provide credentials from your own development Supabase project.

Never commit:

- Database credentials.
- Supabase service-role keys.
- API secrets.
- Authentication tokens.
- Production credentials.
- Private institutional datasets.
- Personally identifiable information.

### Run the Application

```bash
corepack pnpm dev
```

The application should be available at:

```text
http://localhost:3000
```

### Validate Your Changes

Run the available project validation commands:

```bash
corepack pnpm typecheck

corepack pnpm test

corepack pnpm build
```

These commands verify TypeScript, Node.js unit tests and production compilation respectively.

Do not claim that a check passed unless you actually ran it and observed its result. Report failures and relevant environmental limitations honestly.

---

## 4. Contribution Workflow

We use a collaborative, review-oriented development process.

### Step 1: Identify or Propose an Issue

Look for an existing issue before creating another.

When opening an issue, provide:

- A clear title.
- A description of the problem.
- Relevant context and evidence.
- Reproduction steps where applicable.
- Expected behaviour.
- Proposed direction, if known.

For new features, explain the user need and why the feature belongs in Atlas Sanctum.

### Step 2: Fork the Repository

Fork:

https://github.com/ObiwanKenobee/atlas-sanctum-ym

Clone your fork and configure the upstream remote:

```bash
git remote add upstream https://github.com/ObiwanKenobee/atlas-sanctum-ym.git
```

### Step 3: Create a Branch

Use descriptive branch names.

Examples:

```bash
git checkout -b feat/evidence-provenance

git checkout -b fix/tenant-authorization

git checkout -b docs/architecture-guide

git checkout -b research/water-security
```

Suggested prefixes:

| Prefix | Purpose |
|---|---|
| feat/ | New functionality |
| fix/ | Bug fixes |
| docs/ | Documentation |
| refactor/ | Code restructuring |
| test/ | Testing |
| research/ | Research contributions |
| security/ | Security improvements |
| infrastructure/ | Infrastructure improvements |

### Step 4: Implement Your Contribution

Keep changes focused and maintainable.

We encourage contributors to:

- Follow established project conventions.
- Prefer simple, modular and understandable implementations.
- Reuse established technologies where appropriate.
- Document important architectural decisions.
- Consider security and privacy from the beginning.
- Preserve backward compatibility where practical.
- Avoid unrelated modifications.
- Include appropriate tests.

For significant architectural changes, submit an Architecture Decision Record (ADR) or explain the reasoning in the associated issue or pull request.

### Step 5: Test Your Changes

Before submitting:

```bash
corepack pnpm typecheck

corepack pnpm test

corepack pnpm build
```

For database-related changes, also consider:

- Tenant isolation.
- Row-Level Security policies.
- Authorization boundaries.
- Database constraints.
- Migration safety.
- Data integrity.
- Auditability.
- Rollback behaviour.

Database tests must use an appropriately isolated development environment with synthetic fixtures.

Never experiment against production databases or modify live institutional records without explicit authorization and an approved change process.

### Step 6: Commit Your Changes

Use clear, descriptive commit messages.

Examples:

```text
feat: introduce project evidence registry

fix: enforce project membership authorization

docs: document decision intelligence architecture

test: add tenant isolation coverage

refactor: simplify workspace authorization
```

Conventional Commits are encouraged.

### Step 7: Submit a Pull Request

Submit your pull request against the repository's `main` branch.

Your pull request should include:

- A descriptive title.
- The problem being addressed.
- A summary of changes.
- The reasoning behind the implementation.
- Relevant issue references.
- Tests performed and their results.
- Screenshots for significant interface changes, where applicable.
- Security, privacy and data implications.

Use the following template:

```markdown
## Summary

Describe the contribution.

## Problem

What problem does this solve?

## Proposed Solution

Explain the implementation.

## Testing

- [ ] TypeScript typecheck
- [ ] Unit tests
- [ ] Production build
- [ ] Database tests, where applicable
- [ ] Manual verification, where applicable

## Security and Privacy

Describe relevant security and privacy considerations.

## Evidence

Link relevant documentation, research or related issues.

## Related Issues

Closes #
```

Please disclose any checks that could not be executed and do not present unverified results as successful.

---

## 5. Engineering Principles

All technical contributions should align with the following architectural principles.

### Evidence Before Assertion

Distinguish verified information, assumptions, estimates, hypotheses and predictions.

Systems should preserve information provenance and make it possible to understand where evidence originated.

### Human Dignity Before Optimization

Our technology must respect human agency, privacy, fairness and the dignity of individuals and communities.

### Authorization Before Action

Consequential actions must be subject to appropriate authorization.

AI agents must not independently authorize high-impact financial, humanitarian or institutional decisions.

### Security by Design

Contributions should follow:

- Least-privilege access.
- Secure authentication.
- Explicit authorization.
- Tenant isolation.
- Secure database access.
- Input validation.
- Appropriate audit controls.

### Privacy by Design

Collect only the information necessary for a defined purpose.

Avoid exposing sensitive information through application interfaces, logs, analytics, test fixtures or public documentation.

### Interoperability Before Lock-In

Prefer documented APIs, open standards and portable data models.

### Verification Before Impact Claims

Do not claim that a system has improved human wellbeing, environmental outcomes or institutional performance without appropriate evidence.

---

## 6. Database and Data Architecture Contributions

Atlas Sanctum relies on PostgreSQL and Supabase to establish its institutional data architecture.

Database changes require particular care because they affect authorization, data ownership and institutional trust.

Contributors working on database functionality should:

1. Use version-controlled migrations.
2. Preserve organization and project boundaries.
3. Enforce authorization through database policies and constraints, not merely interface controls.
4. Preserve historical decision and evidence records where immutability is required.
5. Add or update appropriate database authorization tests.
6. Document migration assumptions and dependencies.
7. Avoid destructive schema changes without a clear migration and recovery strategy.

### Evidence and Decision Integrity

The system is being developed around a traceable evidence-to-decision lifecycle.

```text
PLACE
  ↓
EVIDENCE
  ↓
ALTERNATIVES
  ↓
DECISION
  ↓
AUTHORIZATION
  ↓
ACTION
  ↓
VERIFIED OUTCOME
  ↓
LEARNING
```

Changes affecting this lifecycle should preserve provenance, version history, authorization and accountability.

Do not silently overwrite historical evidence or approved decision records.

---

## 7. AI-Assisted Contributions

We recognize that AI tools can improve research, development and engineering productivity.

Contributors may use AI-assisted development tools, including coding assistants and research systems.

However, contributors remain responsible for every submitted contribution.

AI-assisted contributions must:

- Be reviewed and understood by the submitting contributor.
- Be checked for correctness and security.
- Avoid fabricated research, citations and test results.
- Respect software licenses and third-party intellectual property.
- Avoid exposing confidential or personal information to unauthorized AI services.
- Include appropriate tests and documentation.
- Preserve human responsibility for consequential decisions.

Do not submit generated code that you cannot explain, maintain or validate.

When AI substantially generates a contribution, disclose its role where relevant to the review.

---

## 8. Research Contributions

Atlas Sanctum welcomes contributions that strengthen the scientific and intellectual foundations of its systems.

Research contributions may include:

- Literature reviews.
- Technical research papers.
- Scientific datasets.
- Methodological frameworks.
- Comparative technology assessments.
- Experimental results.
- Reproducible computational studies.
- Policy and institutional research.

Research submissions should include:

1. Research question and objectives.
2. Background and related work.
3. Methodology.
4. Data sources and limitations.
5. Findings.
6. Uncertainty and potential biases.
7. References and reproducibility information.

Clearly distinguish established scientific findings from exploratory hypotheses.

Respect dataset licenses, participant consent, research ethics and applicable data-protection requirements.

---

## 9. Documentation Contributions

Documentation is an important part of the Atlas Sanctum infrastructure.

You can help by improving:

- README files.
- Installation instructions.
- Architecture documentation.
- API references.
- Database documentation.
- Research reports.
- Deployment guides.
- Tutorials.
- Technical specifications.
- Governance documentation.

Documentation should be accurate, accessible, well structured and consistent with the actual implementation.

Do not document proposed capabilities as though they are already implemented.

---

## 10. Security Vulnerabilities

Please do not disclose exploitable security vulnerabilities through public GitHub Issues or Discussions.

Report security concerns privately to:

**eugeneochako@gmail.com**

Include:

- A description of the suspected vulnerability.
- Affected components, where known.
- Reproduction steps or a proof of concept.
- Potential impact.
- Suggested mitigation, if available.

Avoid accessing, modifying or exposing another person's data while investigating a vulnerability.

We will review security reports and coordinate appropriate remediation and disclosure.

---

## 11. Community Standards

All contributors are expected to follow the:

[Atlas Sanctum Code of Conduct](CODE_OF_CONDUCT.md)

We are committed to building a community that values:

- Respect.
- Intellectual honesty.
- Constructive disagreement.
- Scientific integrity.
- Responsible engineering.
- Collaboration.
- Human dignity.
- Accountable stewardship.

Discrimination, harassment, intimidation, retaliation and deliberate exposure of private information are not acceptable.

Community participation is open to people of all backgrounds and beliefs.

---

## 12. Recognition and Attribution

We value contributions across disciplines and experience levels.

Contributors may be recognized through:

- GitHub contribution history.
- Pull request acknowledgements.
- Research and publication attribution.
- Project documentation.
- Community announcements.
- Technical and research collaboration.

Please credit original authors, researchers, datasets, software projects and third-party resources.

Recognition should accurately reflect the nature and extent of each contribution.

---

## 13. Licensing and Intellectual Property

Before contributing, review the repository's current license and applicable third-party licenses.

Contributions must be your original work or work that you are legally authorized to submit.

Do not submit proprietary code, copyrighted content, confidential material or datasets without the necessary permissions.

If licensing, attribution or ownership is unclear, raise the question before submitting the contribution.

---

## 14. Questions and Collaboration

You are welcome to start a conversation before submitting a contribution.

For general questions and ideas, use:

[GitHub Discussions](https://github.com/ObiwanKenobee/atlas-sanctum-ym/discussions)

For bugs and implementation tasks, use:

[GitHub Issues](https://github.com/ObiwanKenobee/atlas-sanctum-ym/issues)

For security concerns, contact:

eugeneochako@gmail.com

For broader project information:

[Atlas Sanctum](https://www.atlassanctum.me/)

---

## 15. Our Shared Commitment

Atlas Sanctum is an evolving open-source initiative.

We do not claim to have solved the challenges we are addressing. We are building, researching, testing, learning and collaborating toward practical solutions.

We welcome people who are willing to question assumptions, explore difficult problems, share knowledge and build responsibly.

Our work is guided by a simple conviction:

**Intelligence becomes valuable when it helps people act wisely and serve faithfully.**

Together, we can build infrastructure that strengthens human capabilities, improves institutional decisions, supports ecological regeneration and advances human flourishing.

Thank you for contributing to Atlas Sanctum.

**Observe reality. Understand deeply. Decide wisely. Act responsibly. Verify honestly. Regenerate faithfully.**
