# Security Policy

## Atlas Sanctum

**Security. Privacy. Integrity. Accountable Stewardship.**

Atlas Sanctum is committed to building open, trustworthy and accountable intelligence infrastructure for human flourishing.

Security is a foundational requirement of our work. The systems we develop may process institutional information, community records, geospatial data, financial information, research evidence and decisions affecting real-world people and resources.

We recognize that protecting these systems requires more than secure code. It requires responsible architecture, appropriate access controls, transparent processes, careful data stewardship and continuous improvement.

This document describes how to report security vulnerabilities, how we approach responsible disclosure, and the security principles guiding Atlas Sanctum.

---

## 1. Reporting a Security Vulnerability

**Please do not report security vulnerabilities through public GitHub Issues, Discussions or pull requests.**

Public disclosure before investigation and remediation could expose community members, institutional data and system operators to unnecessary risk.

Report suspected security vulnerabilities privately to:

**Security Contact:** eugeneochako@gmail.com

Use the following email subject:

`[SECURITY] Brief description of vulnerability`

### Information to Include

Where possible, include:

1. **Description:** A clear explanation of the suspected vulnerability.
2. **Affected component:** The relevant application, API, database, integration or infrastructure component.
3. **Impact:** What an attacker might be able to access, modify, disrupt or manipulate.
4. **Reproduction steps:** A safe, minimal demonstration using an authorized test environment.
5. **Evidence:** Relevant logs, screenshots, request examples or proof-of-concept material, with sensitive information removed.
6. **Suggested remediation:** Any proposed mitigation or corrective action, if known.

Please do not include live credentials, authentication tokens, personal information, private institutional records or other sensitive data in an email.

Where a vulnerability involves confidential data, describe the exposure without unnecessarily copying or redistributing that data.

### What Happens After a Report?

Security reports will be handled as responsibly and promptly as circumstances and available resources permit.

Our intended process is:

1. **Acknowledgement:** Confirm receipt where contact is available.
2. **Initial assessment:** Review the report and determine whether it represents a security vulnerability.
3. **Investigation:** Reproduce and assess the issue in an authorized environment.
4. **Impact assessment:** Determine affected components, data boundaries and potential consequences.
5. **Remediation:** Develop and validate an appropriate corrective measure.
6. **Disclosure coordination:** Coordinate appropriate disclosure with the reporter and affected parties.
7. **Verification:** Confirm that the proposed remediation addresses the identified issue.

We do not currently publish a guaranteed response SLA or operate a formal bug bounty programme.

---

## 2. Scope

This policy covers security vulnerabilities affecting Atlas Sanctum's publicly maintained repositories, source code, application interfaces and associated development assets.

The principal repository is:

https://github.com/ObiwanKenobee/atlas-sanctum-ym

Areas within scope include:

### Application Security

- Next.js application security.
- React and TypeScript application code.
- Server-side rendering and request handling.
- Authentication and session management.
- Application API routes.
- Input validation and output handling.
- Authorization and access-control failures.
- Server-side request and integration security.

### Database and Data Security

- PostgreSQL database architecture.
- Supabase authentication and database access.
- Row-Level Security (RLS) policy failures.
- Organization and project tenant isolation.
- Database permissions and authorization boundaries.
- SQL injection and unsafe query handling.
- Data integrity and unauthorized modification.
- Inadequate audit controls.
- Exposure of sensitive records.

### Identity and Access Management

- Authentication bypass.
- Session compromise.
- Privilege escalation.
- Insecure membership management.
- Unauthorized organization or project access.
- Account and identity-management vulnerabilities.
- Improper authorization of institutional actions.

### Infrastructure and Dependencies

- Insecure application configuration.
- Exposed secrets and credentials.
- Vulnerable dependencies.
- Insecure CI/CD configurations.
- Third-party integration vulnerabilities.
- Inadequate security boundaries between environments.
- Vulnerable deployment configurations.

### AI and Decision Intelligence

As Atlas Sanctum develops its intelligence capabilities, the following areas will also be within scope where implemented:

- Unauthorized AI agent access.
- Prompt injection affecting privileged operations.
- Sensitive information disclosure through AI systems.
- Inadequate separation of trusted and untrusted information.
- Manipulation of evidence provenance.
- Unauthorized modification of decision records.
- Insecure AI-to-tool integrations.
- Improper execution of consequential actions.
- Failure of required human authorization controls.

Proposed or planned functionality is not necessarily deployed or operational. A vulnerability report should identify the actual affected implementation wherever possible.

---

## 3. Security Principles

Atlas Sanctum approaches security as a foundational architectural responsibility.

Our security practices are guided by the following principles.

### 3.1 Security by Design

Security must be incorporated into architecture, engineering, deployment and operations rather than added after implementation.

### 3.2 Least Privilege

Every user, service, process and integration should receive only the permissions required for its intended responsibilities.

### 3.3 Defence in Depth

Security should not depend on one mechanism.

Application-level controls, database authorization, infrastructure controls, auditability and operational safeguards should reinforce one another.

### 3.4 Privacy by Design

Personal and institutional data must be handled responsibly.

We prioritize:

- Data minimization.
- Purpose limitation.
- Appropriate access restrictions.
- Secure storage and transmission.
- Retention and deletion controls.
- Protection against unauthorized disclosure.

### 3.5 Tenant Isolation

Institutional information must remain separated according to authorized organizational and project boundaries.

Application interfaces must never be treated as substitutes for database-enforced authorization.

### 3.6 Evidence Integrity

Research evidence, institutional records and consequential decisions must preserve appropriate provenance and historical integrity.

Where immutable records are required, corrections should preserve the original history and establish a traceable revision.

### 3.7 Human Authorization

AI systems must not independently authorize consequential financial, humanitarian or institutional actions.

Appropriate human authority and accountability must remain part of the decision lifecycle.

### 3.8 Transparency and Accountability

Security assumptions, known limitations, incidents and corrective actions should be documented appropriately without unnecessarily exposing sensitive information.

---

## 4. Current Technical Security Context

The current application is built around the following technologies:

| Component | Technology |
|---|---|
| Web framework | Next.js 16 |
| Application language | TypeScript |
| UI framework | React 19 |
| Authentication | Supabase Auth |
| Database | PostgreSQL |
| Database authorization | PostgreSQL Row-Level Security |
| Server integration | Supabase JS and Supabase SSR |
| Package management | pnpm |
| Runtime target | Node.js 22 |

### Existing Security Foundations

The repository includes development work addressing:

- Organization and project-scoped data models.
- Tenant-consistent database relationships.
- Row-Level Security policies.
- Authenticated server-side user verification.
- Explicit authorization for organizational operations.
- Versioned evidence and decision records.
- Append-only approval and audit records.
- Database authorization test suites.
- Synthetic fixtures for development database validation.

These represent implemented development foundations, not independent security certification.

### Known Limitations

Atlas Sanctum is under active development.

The presence of security-oriented architecture does not establish that every application route, integration, deployment or operational process has been comprehensively audited.

No claim of complete production security, regulatory certification, penetration-testing coverage or independently verified security assurance is made by this policy.

Security controls must be validated against the actual application, database, deployment environment and operational configuration.

---

## 5. Responsible Security Research

We welcome good-faith security research that helps us identify and resolve vulnerabilities before they can cause harm.

Researchers must:

- Conduct testing only against systems they own or have explicit authorization to assess.
- Use isolated development environments wherever possible.
- Avoid accessing, modifying, deleting or exfiltrating other people's data.
- Avoid service disruption, denial-of-service testing and destructive activity.
- Avoid social engineering, phishing and attacks against community members.
- Avoid persistence mechanisms, malware deployment or unauthorized account access.
- Stop testing when sensitive information or unauthorized access is encountered.
- Report findings privately through the designated security contact.
- Respect the privacy and confidentiality of affected individuals and institutions.

Do not attempt to prove impact by exploiting a vulnerability against real beneficiaries, community members, institutional partners or production data.

Good-faith research does not authorize access to systems or data without permission.

We will consider the researcher's methods, intent, impact and adherence to this policy when reviewing a disclosure.

---

## 6. Secrets and Sensitive Information

Contributors and maintainers must take particular care when handling credentials and sensitive data.

Never commit:

- Supabase service-role credentials.
- Database passwords.
- Private API keys.
- Authentication tokens.
- Private signing keys.
- Production environment files.
- Personal or institutional data.
- Confidential research datasets.
- Unredacted security incident information.

The current application uses:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

These are public application configuration values, not substitutes for secret server credentials.

Service-role keys and other privileged credentials must never be exposed through public client-side variables.

Contributors must use their own authorized development environments and must not copy production credentials or real institutional records into development fixtures.

If a secret is accidentally committed:

1. Report the exposure privately.
2. Revoke or rotate the affected credential.
3. Investigate potential unauthorized access.
4. Remove the secret from active repository content.
5. Assess whether additional history or deployment remediation is required.

Deleting a secret from the latest commit does not guarantee that previously exposed credentials are safe.

---

## 7. Dependency and Supply Chain Security

Atlas Sanctum depends on open-source technologies and third-party packages.

We encourage contributors to:

- Review dependency security advisories.
- Keep dependencies appropriately maintained.
- Avoid unnecessary dependencies.
- Review package ownership and maintenance status.
- Verify package integrity where practical.
- Monitor transitive dependencies.
- Avoid introducing packages with unclear provenance.
- Document significant security-related dependency changes.

Dependency upgrades should be evaluated for compatibility, security implications and potential breaking changes.

---

## 8. Database and Institutional Data Protection

Atlas Sanctum's institutional architecture requires careful management of data boundaries.

Contributors making database changes must consider:

- Organization ownership.
- Project membership.
- User authorization.
- Tenant isolation.
- Row-Level Security.
- Database grants and constraints.
- Audit-event integrity.
- Evidence provenance.
- Decision-version history.
- Data retention and deletion.
- Recovery and migration safety.

Database authorization must be enforced by the database where appropriate, not simply through frontend restrictions.

Development tests should use isolated databases and synthetic fixtures.

Real institutional data must only be accessed or processed with appropriate authorization and documented safeguards.

---

## 9. Security Incident Management

When a security incident is confirmed, the appropriate response will depend on its severity, scope and potential consequences.

Our intended incident-management principles include:

1. Containment of the affected vulnerability or system.
2. Protection of affected people and institutional data.
3. Preservation of relevant evidence.
4. Assessment of the incident's scope and impact.
5. Credential rotation or access revocation where necessary.
6. Remediation and recovery.
7. Appropriate communication with affected parties.
8. Post-incident review and preventive improvements.

Incident communication should be accurate, proportionate and mindful of privacy.

We will not publish identifiable personal information, confidential institutional records or exploitable technical details unnecessarily.

---

## 10. Security Updates and Supported Versions

Atlas Sanctum is an evolving open-source project.

The default development branch is:

`main`

The latest default-branch implementation is the primary focus of ongoing security development.

At present:

- No formal long-term-support release schedule is established.
- No guaranteed security maintenance period is published for historical versions.
- Separate deployments may have different configuration and security characteristics.
- Operators are responsible for maintaining the security of their own deployments and infrastructure.

Security updates and relevant remediation work will be communicated through appropriate repository commits, releases or security advisories where available.

---

## 11. Security Disclosure and Coordination

We believe responsible disclosure strengthens the open-source ecosystem.

Researchers who identify genuine vulnerabilities help protect the people, institutions and systems that depend on technology.

We encourage coordinated disclosure that provides reasonable opportunity for investigation, remediation and communication with affected parties.

Before publishing technical details that could enable exploitation, coordinate disclosure with the Atlas Sanctum maintainers.

We will seek to acknowledge research contributions accurately and provide appropriate attribution, subject to the researcher's preferences and safety.

There is currently no guaranteed financial reward or bug bounty associated with reporting a vulnerability.

---

## 12. Contact

For security vulnerabilities, responsible disclosure and security-related concerns:

**Atlas Sanctum Security Contact**

Email: eugeneochako@gmail.com

Subject: `[SECURITY] Brief description of vulnerability`

Repository:

https://github.com/ObiwanKenobee/atlas-sanctum-ym

Project website:

https://www.atlassanctum.me/

For general development contributions, consult [CONTRIBUTING.md](CONTRIBUTING.md).

For community conduct and reporting non-security concerns, consult [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

---

## 13. Our Commitment

Security is not a destination or a feature that can be declared complete.

It is an ongoing discipline requiring engineering excellence, responsible stewardship, transparent governance and continuous learning.

As Atlas Sanctum develops, we aim to strengthen the security of the systems that connect evidence, institutions, resources, decisions and real-world outcomes.

Our responsibility is not merely to build intelligent systems, but to ensure that the intelligence and infrastructure we develop are worthy of the trust placed in them.

**Secure by design. Governed by truth. Accountable in action. Directed toward human flourishing.**

---

*This policy is maintained as part of the Atlas Sanctum open-source governance documentation and may evolve as the project's technical architecture and operational maturity develop.*
